import type { Meta, StoryObj } from "@storybook/react";
import { CalendarCheck, Bookmark } from "lucide-react";
import { Toast, ToastProvider, useToast } from "@/components/molecules/Toast";
import { Button } from "@/components/atoms/Button";
import { attachSource } from "../withSource";
import __src from "!!raw-loader!../../components/molecules/Toast.tsx";

/**
 * `Toast` gives transient, auto-dismissing feedback after a user action —
 * *Saved Sunshine Montessori*, *Enquiry captured*, *Couldn't load reviews*.
 *
 * ### Anatomy
 * | Part | Role |
 * | --- | --- |
 * | Variant icon | success / error / info / warning, colour-coded. |
 * | Title | Bold, one-line confirmation. |
 * | Description | Optional supporting detail. |
 * | Close | Icon-only dismiss (`aria-label`). |
 *
 * ### When to use
 * Use for low-stakes, non-blocking confirmations. For decisions that need a
 * response, use a Dialog instead. For persistent page-level problems, use an
 * inline error banner.
 *
 * ### Usage
 * Wrap once with `ToastProvider`, then call `useToast().toast({ variant, title })`
 * from any descendant. Auto-dismisses after `duration` (default 4s); pass
 * `duration: 0` to keep it until dismissed.
 *
 * ### Accessibility
 * Error/warning toasts render `role="alert"` (assertive); success/info use
 * `role="status"` (polite). The close control is keyboard-operable with a visible
 * focus ring and an `aria-label`.
 */
const meta = {
  title: "Molecules/Toast",
  component: Toast,
  parameters: {
    layout: "centered",
    docs: {
      description: {
        component:
          "Transient auto-dismissing feedback pill (success/error/info/warning) with an imperative `useToast()` API via `ToastProvider`."
      }
    }
  },
  argTypes: {
    variant: {
      description: "Semantic intent — sets icon, colour and live-region politeness.",
      control: "inline-radio",
      options: ["success", "error", "info", "warning"],
      table: { type: { summary: "success | error | info | warning" }, defaultValue: { summary: "info" } }
    },
    title: { description: "Bold headline line.", control: "text" },
    description: { description: "Optional supporting line.", control: "text" },
    onDismiss: { description: "Renders the close button when provided.", control: false }
  },
  args: {
    variant: "success",
    title: "Saved Sunshine Montessori",
    description: "Find it later under your shortlist."
  }
} satisfies Meta<typeof Toast>;

attachSource(meta, __src);
export default meta;
type Story = StoryObj<typeof meta>;

/** The presentational pill in isolation — tweak variant, title and description. */
export const Playground: Story = {
  render: (args) => (
    <div className="w-[22rem]">
      <Toast {...args} onDismiss={() => {}} />
    </div>
  )
};

export const Success: Story = {
  args: { variant: "success", title: "Enquiry captured", description: "The preschool will reach out within 24 hours." },
  render: Playground.render
};

export const ErrorToast: Story = {
  name: "Error",
  args: { variant: "error", title: "Couldn't send enquiry", description: "Check your connection and try again." },
  render: Playground.render
};

export const Info: Story = {
  args: { variant: "info", title: "Added to comparison", description: "Compare up to 3 preschools side by side." },
  render: Playground.render
};

export const Warning: Story = {
  args: { variant: "warning", title: "Profile unclaimed", description: "Some details may be out of date." },
  render: Playground.render
};

/** All four semantic variants stacked, as they'd appear in the viewport. */
export const AllVariants: Story = {
  parameters: { controls: { disable: true } },
  render: () => (
    <div className="flex w-[22rem] flex-col gap-3">
      <Toast variant="success" title="Saved Sunshine Montessori" description="Find it later under your shortlist." onDismiss={() => {}} />
      <Toast variant="info" title="Added to comparison" description="Compare up to 3 preschools side by side." onDismiss={() => {}} />
      <Toast variant="warning" title="Visit slots filling fast" description="Only 2 slots left this Saturday." onDismiss={() => {}} />
      <Toast variant="error" title="Couldn't load reviews" description="Please try again in a moment." onDismiss={() => {}} />
    </div>
  )
};

/* ------------------------------------------------------------------ */
/* Live provider demo — buttons trigger real auto-dismissing toasts    */
/* ------------------------------------------------------------------ */

function ToastTriggers() {
  const { toast } = useToast();
  return (
    <div className="flex flex-wrap gap-3">
      <Button
        variant="secondary"
        leftIcon={<Bookmark className="h-4 w-4" />}
        onClick={() => toast({ variant: "success", title: "Saved Sunshine Montessori", description: "Find it later under your shortlist." })}
      >
        Save school
      </Button>
      <Button
        variant="primary"
        leftIcon={<CalendarCheck className="h-4 w-4" />}
        onClick={() => toast({ variant: "info", title: "Enquiry captured", description: "The preschool will reach out within 24 hours." })}
      >
        Enquire now
      </Button>
      <Button
        variant="outline"
        onClick={() => toast({ variant: "warning", title: "Visit slots filling fast", description: "Only 2 slots left this Saturday." })}
      >
        Book a visit
      </Button>
      <Button
        variant="danger"
        onClick={() => toast({ variant: "error", title: "Couldn't send enquiry", description: "Check your connection and try again." })}
      >
        Simulate failure
      </Button>
    </div>
  );
}

/**
 * Realistic flow: each button enqueues a real toast that animates in at the
 * bottom-centre and auto-dismisses after 4s (or on close). This is the intended
 * production wiring — `ToastProvider` + `useToast()`.
 */
export const WithProvider: Story = {
  name: "Live (Provider + trigger)",
  parameters: { layout: "padded", controls: { disable: true } },
  render: () => (
    <ToastProvider>
      <ToastTriggers />
    </ToastProvider>
  )
};
