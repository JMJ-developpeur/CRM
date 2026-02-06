import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

interface TopCompaniesProps {
  data: { company: string; total: number; won: number }[];
  onCompanyClick?: (company: string) => void;
}

export function TopCompanies({ data, onCompanyClick }: TopCompaniesProps) {
  const maxTotal = Math.max(...data.map((d) => d.total), 1);

  return (
    <Card>
      <CardHeader>
        <CardTitle>Top entreprises</CardTitle>
        <CardDescription>Par nombre de contacts</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {data.map((item) => (
            <div
              key={item.company}
              className={`space-y-1.5${onCompanyClick ? " cursor-pointer rounded-md px-2 py-1.5 -mx-2 transition-colors hover:bg-muted" : ""}`}
              onClick={() => onCompanyClick?.(item.company)}
            >
              <div className="flex items-center justify-between text-sm">
                <span className="font-medium truncate mr-2">
                  {item.company}
                </span>
                <span className="text-muted-foreground shrink-0">
                  {item.total} contact{item.total > 1 ? "s" : ""}
                  {item.won > 0 && (
                    <span className="text-green-600 ml-1">
                      ({item.won} gagné{item.won > 1 ? "s" : ""})
                    </span>
                  )}
                </span>
              </div>
              <div className="h-2 w-full rounded-full bg-muted overflow-hidden">
                <div
                  className="h-full rounded-full bg-primary transition-all"
                  style={{ width: `${(item.total / maxTotal) * 100}%` }}
                />
              </div>
            </div>
          ))}
          {data.length === 0 && (
            <p className="text-sm text-muted-foreground text-center py-4">
              Aucune entreprise
            </p>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
