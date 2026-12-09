import { ButtonShadcn } from "@/components/ui/button-shadcn"
import {
  SelectShadcn,
  SelectContentShadcn,
  SelectItemShadcn,
  SelectTriggerShadcn,
} from "@/components/ui/select-shadcn"
import { SwitchShadcn } from "@/components/ui/switch-shadcn"
import { TabsShadcn, TabsListShadcn, TabsTriggerShadcn } from "@/components/ui/tabs-shadcn"
import { Icon } from "./icon"

const card = "flex h-[68px] items-center rounded-xl bg-card shadow-card"
const tab =
  "h-9 rounded-sm px-3.5 text-sm font-normal text-secondary-foreground data-active:shadow-raised!"

export function Toolbar({
  debug,
  onDebugChange,
  hideSteps,
  onHideStepsChange,
}: {
  debug: boolean
  onDebugChange: (value: boolean) => void
  hideSteps: boolean
  onHideStepsChange: (value: boolean) => void
}) {
  return (
    <div className="flex shrink-0 gap-2">
      <div className={`${card} p-4`}>
        <ButtonShadcn variant="secondary" size="icon" aria-label="Chat list">
          <Icon name="list-bulleted" />
        </ButtonShadcn>
      </div>

      <div className={`${card} min-w-0 flex-1 gap-2 px-4`}>
        <TabsShadcn defaultValue="text">
          <TabsListShadcn className="h-11! gap-1 rounded-md p-1">
            <TabsTriggerShadcn value="text" className={tab}>
              Text Chat
            </TabsTriggerShadcn>
            <TabsTriggerShadcn value="voice" className={tab}>
              Voice Call
            </TabsTriggerShadcn>
          </TabsListShadcn>
        </TabsShadcn>
        <SelectShadcn defaultValue="simulation">
          <SelectTriggerShadcn
            aria-label="Scenario"
            label="Scenario"
            containerClassName="min-w-0 flex-1"
          />
          <SelectContentShadcn position="popper">
            <SelectItemShadcn value="simulation">Simulation</SelectItemShadcn>
          </SelectContentShadcn>
        </SelectShadcn>
      </div>

      <div className={`${card} gap-2 px-4`}>
        <SwitchShadcn
          label="Debug Mode"
          checked={debug}
          onCheckedChange={onDebugChange}
        />
        <span title="Debug Mode shows technical details" className="-ml-1.5">
          <Icon name="info" />
        </span>
        <ButtonShadcn
          variant="secondary"
          aria-pressed={hideSteps}
          onClick={() => onHideStepsChange(!hideSteps)}
                  >
          <Icon name="eye-off" />
          {hideSteps ? "Show System Steps" : "Hide System Steps"}
        </ButtonShadcn>
        <ButtonShadcn variant="secondary">
          Context
        </ButtonShadcn>
        <ButtonShadcn variant="secondary" size="icon" aria-label="Copy link">
          <Icon name="linked" />
        </ButtonShadcn>
        <ButtonShadcn variant="secondary" size="icon" aria-label="More actions">
          <Icon name="actions" />
        </ButtonShadcn>
      </div>
    </div>
  )
}
