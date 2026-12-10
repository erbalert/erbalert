import { HyperlinkShadcn } from "@/components/ui/hyperlink-shadcn"

const heading = "mb-3 text-base font-semibold"
const caption = "text-xs text-muted-foreground"

export function HyperlinkPage() {
  return (
    <main className="mx-auto flex max-w-4xl flex-col gap-8 p-8 text-[13px]">
      <header>
        <h1 className="text-base font-semibold">Hyperlink</h1>
        <a href="#components" className="text-primary">
          ← В каталог
        </a>
      </header>

      <section>
        <h2 className={heading}>Отдельно и в тексте</h2>
        <div className="flex flex-col gap-3">
          <HyperlinkShadcn href="#components/hyperlink">
            Knowledge Base
          </HyperlinkShadcn>
          <p>
            Check information in{" "}
            <HyperlinkShadcn href="#components/hyperlink">
              Knowledge Base
            </HyperlinkShadcn>
          </p>
          <p>
            Important Information:{" "}
            <HyperlinkShadcn href="#components/hyperlink">
              Knowledge Base 1
            </HyperlinkShadcn>
            ,{" "}
            <HyperlinkShadcn href="#components/hyperlink">
              Knowledge Base 2
            </HyperlinkShadcn>
          </p>
        </div>
      </section>

      <section>
        <h2 className={heading}>Знаки препинания</h2>
        <div className="flex flex-col gap-3">
          <p>
            Verified source of information —{" "}
            <HyperlinkShadcn href="#components/hyperlink">
              Knowledge Base
            </HyperlinkShadcn>
          </p>
          <p>
            <HyperlinkShadcn href="#components/hyperlink">
              Kittens and puppies — excellent anti-stress!
            </HyperlinkShadcn>
          </p>
          <p>
            All necessary information is stored in{" "}
            <HyperlinkShadcn href="#components/hyperlink">
              «Knowledge Base»
            </HyperlinkShadcn>
          </p>
          <p className={caption}>
            Знак, который стоит вплотную к тексту, и кавычки входят в ссылку.
          </p>
        </div>
      </section>

      <section>
        <h2 className={heading}>Состояния</h2>
        <div className="flex gap-8">
          <HyperlinkShadcn href="#components/hyperlink">
            Обычная
          </HyperlinkShadcn>
          <HyperlinkShadcn href="https://example.com" target="_blank">
            Внешняя
          </HyperlinkShadcn>
          <HyperlinkShadcn disabled>Disabled</HyperlinkShadcn>
        </div>
        <p className={`${caption} mt-2`}>
          Подчёркивание при наведении, синяя рамка при фокусе с клавиатуры
          (Tab).
        </p>
      </section>
    </main>
  )
}
