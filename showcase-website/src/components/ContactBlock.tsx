"use client";

import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";

export default function ContactBlock() {
  return (
    <Card className="max-w-2xl w-full bg-background/60 backdrop-blur">
      <CardHeader>
        <CardTitle className="text-2xl">Parlons de votre projet</CardTitle>
      </CardHeader>
      <CardContent>
        <form className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="name">Nom</Label>
            <Input id="name" placeholder="Votre nom" />
          </div>
          
          <div className="space-y-2">
            <Label htmlFor="email">Email</Label>
            <Input id="email" type="email" placeholder="votre@email.com" />
          </div>
          
          <div className="space-y-2">
            <Label htmlFor="message">Message</Label>
            <Textarea id="message" placeholder="Décrivez votre projet..." rows={5} />
          </div>
          
          <Button type="submit" className="w-full">
            Envoyer
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}
