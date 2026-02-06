from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from database import get_db
from models import User
from routes.auth import get_current_user
import os

router = APIRouter(prefix="/api/ai", tags=["ai"])

def generate_ai_response(contact_name: str, company: str, job_title: str, status: str, question: str) -> str:
    """Generate response using Claude API or fallback"""
    
    try:
        # Try to import and use Anthropic
        try:
            import anthropic
        except ImportError:
            raise ImportError("anthropic not installed")
        
        api_key = os.getenv("ANTHROPIC_API_KEY")
        if not api_key:
            raise ValueError("ANTHROPIC_API_KEY not configured")
            
        client = anthropic.Anthropic(api_key=api_key)
        
        context = f"""
Tu es un assistant de vente et marketing CRM expert. 
Tu dois aider à déterminer les prochaines étapes pour un contact.

Contact: {contact_name}
Entreprise: {company or "Non renseignée"}
Poste: {job_title or "Non renseigné"}
Statut actuel: {status}

Question de l'utilisateur: {question}

Fournis une réponse claire et concise (2-3 phrases max) avec des actions concrètes à prendre.
"""
        
        message = client.messages.create(
            model="claude-3-5-sonnet-20241022",
            max_tokens=1024,
            messages=[
                {"role": "user", "content": context}
            ],
        )
        
        return message.content[0].text
        
    except Exception as e:
        # Fallback response
        print(f"AI Error: {e}")
        return f"Assistant IA non disponible. Suggestion : Pour {contact_name}, l'étape suivante dépend du statut actuel ({status}). Je vous recommande de vérifier les détails et de planifier une relance appropriée."


@router.post("/next-steps")
async def get_next_steps(
    data: dict,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    """Generate next steps for a contact using Claude AI"""
    
    contact_name = data.get("contact_name", "")
    company = data.get("company", "")
    job_title = data.get("job_title", "")
    status = data.get("status", "")
    question = data.get("question", "")
    
    if not question:
        raise HTTPException(status_code=400, detail="Question required")
    
    response_text = generate_ai_response(contact_name, company, job_title, status, question)
    
    return {
        "response": response_text,
        "contact": contact_name,
    }

