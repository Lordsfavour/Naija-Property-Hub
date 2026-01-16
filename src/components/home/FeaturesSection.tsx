import { ShieldCheck, Search, Handshake } from "lucide-react";
import { Card, CardHeader, CardTitle, CardDescription } from "../ui/card";

const features = [
    {
        icon: <Search className="w-10 h-10 text-primary" />,
        title: "Wide Range of Properties",
        description: "From luxury villas to affordable apartments, we have a diverse portfolio to match your needs and budget.",
    },
    {
        icon: <Handshake className="w-10 h-10 text-primary" />,
        title: "Trusted Expert Agents",
        description: "Our experienced and certified agents are dedicated to guiding you through every step of your real estate journey.",
    },
    {
        icon: <ShieldCheck className="w-10 h-10 text-primary" />,
        title: "Secure & Transparent Deals",
        description: "We prioritize your peace of mind with secure transactions and transparent communication from start to finish.",
    },
];

export function FeaturesSection() {
    return (
        <section className="py-16 sm:py-24 bg-secondary">
            <div className="container mx-auto px-4">
                <div className="text-center mb-12">
                    <h2 className="text-3xl md:text-4xl font-bold">
                        Why Choose Realty Hub?
                    </h2>
                    <p className="mt-4 max-w-2xl mx-auto text-muted-foreground text-lg">
                        We offer a seamless and trustworthy real estate experience.
                    </p>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {features.map((feature, index) => (
                        <Card key={index} className="text-center p-6 border-2 border-transparent hover:border-primary hover:shadow-2xl transition-all duration-300">
                            <CardHeader className="items-center">
                                {feature.icon}
                                <CardTitle className="mt-4 text-2xl font-semibold">{feature.title}</CardTitle>
                            </CardHeader>
                            <CardDescription className="text-base">
                                {feature.description}
                            </CardDescription>
                        </Card>
                    ))}
                </div>
            </div>
        </section>
    )
}
