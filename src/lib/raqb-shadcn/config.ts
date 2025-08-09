import { BasicConfig,
  type Config,
  type RenderSettings,
  type Widgets
} from "@react-awesome-query-builder/ui";
import { ShadcnButtonWidget } from "./widgets/shadcn-button-widget";
import { ShadcnSelectWidget } from "./widgets/shadcn-select-widget";
import { ShadcnFieldWidget } from "./widgets/shadcn-field-widget";
import { ShadcnConjsWidget } from "./widgets/shadcn-conjs-widget";
import { ShadcnTextWidget } from "./widgets/shadcn-text-widget";
import { ShadcnBooleanWidget } from "./widgets/shadcn-boolean-widget";
import { ShadcnNumberWidget } from "./widgets/shadcn-number-widget";

const shadcnWidgets = {
  ShadcnBooleanWidget: ShadcnBooleanWidget,
  ShadcnButtonWidget: ShadcnButtonWidget,
  ShadcnSelectWidget: ShadcnSelectWidget,
  ShadcnFieldWidget: ShadcnFieldWidget,
  ShadcnConjsWidget: ShadcnConjsWidget,
  ShadcnTextWidget: ShadcnTextWidget,
  ShadcnNumberWidget: ShadcnNumberWidget,
}

const renderSettings: RenderSettings = {
  renderButton: (props, ctx) => {
    return ctx!.RCE(ctx!.W.ShadcnButtonWidget, props);
  },
  renderOperator: (props, ctx) => {
    return ctx!.RCE(ctx!.W.ShadcnFieldWidget, props);
  },
  renderField: (props, ctx) => {
    return ctx!.RCE(ctx!.W.ShadcnFieldWidget, props);
  },
  renderSwitch: (props, ctx) => {
    return ctx!.RCE(ctx!.W.ShadcnFieldWidget, props);
  },
  renderValueSources: (props, ctx) => {
    return ctx!.RCE(ctx!.W.ShadcnFieldWidget, props);
  },
  renderConjs: (props, ctx) => {
    return ctx!.RCE(ctx!.W.ShadcnConjsWidget, props);
  },
};

const widgets: Widgets = { // TODO: Fix types, any for now.
  ...BasicConfig.widgets,
  boolean: {
    ...BasicConfig.widgets.boolean,
    factory: (props: any, { RCE, W: { ShadcnBooleanWidget } }: any) => RCE(ShadcnBooleanWidget, props),
  },
  select: {
    ...BasicConfig.widgets.select,
    factory: (props: any, { RCE, W: { ShadcnSelectWidget } }: any) => RCE(ShadcnSelectWidget, props),
  },
  text: {
    ...BasicConfig.widgets.text,
    factory: (props: any, { RCE, W: { ShadcnTextWidget } }: any) => RCE(ShadcnTextWidget, props),
  },
  number: {
    ...BasicConfig.widgets.number,
    factory: (props: any, { RCE, W: { ShadcnNumberWidget } }: any) => RCE(ShadcnNumberWidget, props),
  },
};

const ctx = {
  ...BasicConfig.ctx,
  W: {
    ...BasicConfig.ctx.W,
    ...shadcnWidgets,
  },
};

export const shadcnConfig: Config = {
  ...BasicConfig,
  ctx,
  widgets,
  settings: {
    ...BasicConfig.settings,
    ...renderSettings,
  },
};
