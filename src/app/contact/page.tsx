'use client';

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Mail, Phone, MapPin } from "lucide-react";

export default function ContactPage() {

    return (
        <div className="bg-background">
            <div className="container mx-auto px-4 py-16 sm:py-24">
                <div className="text-center mb-12">
                    <h1 className="text-4xl md:text-5xl font-bold">
                        Get In Touch
                    </h1>
                    <p className="mt-4 max-w-2xl mx-auto text-muted-foreground text-lg">
                        Have a question or want to schedule a viewing? We're here to help.
                    </p>
                </div>

                <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-12">
                    <div className="bg-secondary p-8 rounded-lg">
                        <h2 className="text-2xl font-bold mb-6">Send us a message</h2>
                        <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
                            <Input placeholder="Your Name" required />
                            <Input type="email" placeholder="Your Email" required />
                            <Input placeholder="Subject" />
                            <Textarea placeholder="Your Message" rows={5} required />
                            <Button type="submit" size="lg">Send Message</Button>
                        </form>
                    </div>
                    <div className="space-y-8">
                        <div>
                            <h2 className="text-2xl font-bold">Our Contact Details</h2>
                            <p className="text-muted-foreground mt-2">Our team is available to assist you during business hours.</p>
                        </div>
                        <div className="space-y-6">
                            <div className="flex items-start gap-4">
                                <Mail className="w-6 h-6 text-primary mt-1"/>
                                <div>
                                    <h3 className="font-semibold">Email</h3>
                                    <a href="mailto:chinedu.okoro@realtyhub.com" className="text-muted-foreground hover:text-primary transition-colors">chinedu.okoro@realtyhub.com</a>
                                </div>
                            </div>
                             <div className="flex items-start gap-4">
                                <Phone className="w-6 h-6 text-primary mt-1"/>
                                <div>
                                    <h3 className="font-semibold">Phone</h3>
                                    <p className="text-muted-foreground">+234 801 234 5678</p>
                                </div>
                            </div>
                             <div className="flex items-start gap-4">
                                <MapPin className="w-6 h-6 text-primary mt-1"/>
                                <div>
                                    <h3 className="font-semibold">Office</h3>
                                    <p className="text-muted-foreground">123 Real Estate Avenue, <br/>Lekki Phase 1, Lagos, Nigeria</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
