import { PageHeader } from '@/components/page-header';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { mission, vision, values } from '@/lib/institutional-data';

export default function InstitutionalPage() {
  return (
    <>
      <PageHeader title="Nossa Cultura" navId="institutional" />
      <div className="space-y-12">
        <section>
          <Card className="border-primary/20 shadow-lg shadow-primary/5">
            <CardHeader>
              <CardTitle className="text-3xl font-bold font-headline text-primary">Missão</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-xl text-muted-foreground leading-relaxed">
                {mission}
              </p>
            </CardContent>
          </Card>
        </section>

        <section>
          <Card className="border-secondary/20">
            <CardHeader>
              <CardTitle className="text-3xl font-bold font-headline">Visão</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-xl text-muted-foreground leading-relaxed">
                {vision}
              </p>
            </CardContent>
          </Card>
        </section>

        <section>
          <h2 className="text-3xl font-bold font-headline mb-6 text-center">Nossos Valores</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((value) => {
              const Icon = value.icon;
              return (
                <Card key={value.title} className="text-center hover:border-primary/50 transition-colors">
                  <CardHeader className="items-center">
                    <div className="flex h-16 w-16 items-center justify-center rounded-full bg-primary/10 mb-4">
                        <Icon className="h-8 w-8 text-primary" />
                    </div>
                    <CardTitle>{value.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground">{value.description}</p>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </section>
      </div>
    </>
  );
}
