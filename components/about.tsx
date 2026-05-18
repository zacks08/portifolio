"use client"

import { Card, CardContent } from "@/components/ui/card"
import { User, MapPin, Mail, Brain, Phone } from "lucide-react"
import { useInView } from "react-intersection-observer"
import { useEffect, useState } from "react"

export default function About() {
  const { ref, inView } = useInView({
    triggerOnce: true,
    threshold: 0.1,
  })

  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  if (!mounted) return null

  return (
    <section id="about" className="section" ref={ref}>
      <h2 className="section-heading">
        <User className="h-6 w-6 text-primary" /> Sobre Mim
      </h2>
      <div className={`grid md:grid-cols-2 gap-8 ${inView ? "animate-in" : "opacity-0"}`}>
        <div>
          <h3 className="text-2xl font-semibold mb-4 text-primary">Perfil Profissional</h3>
          <p className="text-lg mb-6">
            Sou movido por resultados. Com base tecnica em programacao e fogo no peito para vendas e gestao, conecto o melhor dos dois mundos: entendo de dados, automacao e tecnologia, mas meu foco e fazer o negocio crescer.
          </p>
          <p className="text-lg mb-6">
            Atualmente curso Administracao na UNIFAMETRO e busco oportunidades onde eu possa aplicar tecnologia para otimizar processos comerciais e ajudar times de vendas a atingirem metas.
          </p>
          <div className="flex flex-col gap-3 text-muted-foreground">
            <div className="flex items-center gap-2">
              <Mail className="h-5 w-5 text-primary" />
              <a href="mailto:isaac.dev.contato08@gmail.com" className="hover:text-primary transition-colors">
                isaac.dev.contato08@gmail.com
              </a>
            </div>
            <div className="flex items-center gap-2">
              <Phone className="h-5 w-5 text-primary" />
              <a href="tel:+5585985377239" className="hover:text-primary transition-colors">
                (85) 98537-7239
              </a>
            </div>
            <div className="flex items-center gap-2">
              <MapPin className="h-5 w-5 text-primary" />
              <span>Fortaleza - CE, Brasil</span>
            </div>
          </div>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <Card className="sm:col-span-2">
            <CardContent className="p-6">
              <h3 className="text-xl font-semibold mb-2 flex items-center gap-2">
                <Brain className="h-5 w-5 text-primary" /> Objetivo
              </h3>
              <p>
                Estou aberto a trabalhos ou oportunidades em gestao/vendas com foco em inovacao. Quero aplicar minha base tecnologica para otimizar processos comerciais, analisar dados de vendas e ajudar empresas a crescerem de forma inteligente.
              </p>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6">
              <h3 className="text-xl font-semibold mb-2 flex items-center gap-2">
                <Brain className="h-5 w-5 text-primary" /> Diferencial
              </h3>
              <p>
                Entendo de tecnologia e sei vender. Combino conhecimento tecnico com visao comercial para gerar resultados.
              </p>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6">
              <h3 className="text-xl font-semibold mb-2 flex items-center gap-2">
                <Brain className="h-5 w-5 text-primary" /> Foco
              </h3>
              <p>
                Usar dados e automacao para ajudar times de vendas a baterem metas e empresas a crescerem.
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  )
}
