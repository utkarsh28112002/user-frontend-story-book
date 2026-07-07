import type { Meta, StoryObj } from "@storybook/react";
import { expect, fn, userEvent, waitFor, within } from "@storybook/test";
import { EmailSignup } from "@/components/molecules/EmailSignup";
import { attachSource } from "../withSource";
import __src from "!!raw-loader!../../components/molecules/EmailSignup.tsx";

/**
 * `EmailSignup` is the inline email-capture molecule from the school-detail
 * **engagement band** ("Get Bengaluru admissions updates"). A single email field
 * and submit button sit on one row, with full idle / loading / success / error
 * handling and inline validation.
 *
 * ### Anatomy
 * | Part | Role |
 * | --- | --- |
 * | Email field | `type=email` with a mail icon and hidden label. |
 * | Submit button | Primary CTA; swaps to a spinner + "Submitting…" while pending. |
 * | Message row | `role="alert"` for errors, `aria-live` status for success. |
 *
 * ### When to use
 * Lightweight, low-commitment capture inside a marketing/engagement band or a
 * card CTA. For a full enquiry (name, phone, message) use the enquiry form instead.
 *
 * ### Variants
 * - `default` — light surface, brand-blue button.
 * - `band` — reversed white-on-brand-blue for the full-width engagement band.
 *
 * ### Accessibility
 * The field has a visually-hidden `<label>`; validation errors use `role="alert"`
 * and `aria-invalid`, success announces via an `aria-live="polite"` region, and the
 * form sets `aria-busy` while submitting. Fully keyboard operable with a visible focus ring.
 */
const meta = {
  title: "Molecules/EmailSignup",
  component: EmailSignup,
  parameters: {
    layout: "padded",
    docs: {
      description: {
        component:
          "Inline email capture with idle/loading/success/error states, inline validation, and a brand-blue band variant. Submission is mocked with setTimeout."
      }
    }
  },
  argTypes: {
    variant: {
      description: "Visual treatment — `band` reverses colours for the brand-blue engagement band.",
      control: "inline-radio",
      options: ["default", "band"],
      table: { type: { summary: '"default" | "band"' }, defaultValue: { summary: "default" } }
    },
    placeholder: { description: "Field placeholder.", control: "text", table: { defaultValue: { summary: "Enter your email" } } },
    label: { description: "Visually-hidden accessible label.", control: "text", table: { defaultValue: { summary: "Email address" } } },
    buttonText: { description: "Idle submit-button text.", control: "text", table: { defaultValue: { summary: "Notify me" } } },
    successMessage: { description: "Message shown after a successful submit.", control: "text" },
    onSubmit: { description: "Async submit handler; omit to use the built-in setTimeout mock.", control: false, table: { type: { summary: "(email: string) => Promise<void> | void" } } },
    className: { control: false }
  },
  args: {
    variant: "default",
    placeholder: "Enter your email",
    buttonText: "Notify me",
    onSubmit: fn(async () => {})
  },
  decorators: [(S) => <div className="mx-auto max-w-xl"><S /></div>]
} satisfies Meta<typeof EmailSignup>;

attachSource(meta, __src);
export default meta;
type Story = StoryObj<typeof meta>;

/** Interactive — type an email and submit. Uses the async `onSubmit` mock. */
export const Playground: Story = {};

/** Default treatment on a light card surface. */
export const Default: Story = {
  render: (args) => (
    <div className="rounded-xl border border-border bg-card p-6 shadow-ds-sm">
      <h3 className="text-lg font-bold tracking-[-0.02em] text-foreground">Get Bengaluru admissions updates</h3>
      <p className="mb-4 mt-1 text-[15px] text-ink-2">Alerts for admissions, fees and open seats at Sunshine Montessori.</p>
      <EmailSignup {...args} />
    </div>
  )
};

/** The full-width brand-blue engagement band, as seen below the reviews section on the detail page. */
export const OnBrandBand: Story = {
  args: { variant: "band" },
  parameters: { backgrounds: { default: "brand" } },
  render: (args) => (
    <div className="rounded-xl bg-primary p-8">
      <h3 className="text-xl font-bold tracking-[-0.02em] text-white">Get Bengaluru admissions updates</h3>
      <p className="mb-5 mt-1.5 text-[15px] text-white/85">Email alerts for admissions, fees and open seats.</p>
      <EmailSignup {...args} />
    </div>
  )
};

/** Error state — submitting an invalid email surfaces an inline `role="alert"` message. */
export const ErrorState: Story = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await userEvent.type(canvas.getByRole("textbox"), "not-an-email");
    await userEvent.click(canvas.getByRole("button", { name: /notify me/i }));
    await waitFor(() => expect(canvas.getByRole("alert")).toBeInTheDocument());
  }
};

/** Loading state — while the mock submit is pending the button shows a spinner and the field is disabled. */
export const Loading: Story = {
  args: { onSubmit: fn(() => new Promise<void>(() => {})) },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await userEvent.type(canvas.getByRole("textbox"), "priya@example.com");
    await userEvent.click(canvas.getByRole("button", { name: /notify me/i }));
    await waitFor(() => expect(canvas.getByRole("button", { name: /submitting/i })).toBeDisabled());
  }
};

/** Success state — a valid submission replaces the form with a confirmation message. */
export const Success: Story = {
  args: { onSubmit: fn(async () => {}) },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await userEvent.type(canvas.getByRole("textbox"), "priya@example.com");
    await userEvent.click(canvas.getByRole("button", { name: /notify me/i }));
    await waitFor(() => expect(canvas.getByRole("status")).toBeInTheDocument());
  }
};

/** Both variants and the success state side by side. */
export const Showcase: Story = {
  parameters: { controls: { disable: true } },
  render: () => (
    <div className="flex flex-col gap-6">
      <div className="rounded-xl border border-border bg-card p-6 shadow-ds-sm">
        <p className="mb-3 font-mono text-[11px] text-ink-3">variant=default</p>
        <EmailSignup />
      </div>
      <div className="rounded-xl bg-primary p-6">
        <p className="mb-3 font-mono text-[11px] text-white/70">variant=band</p>
        <EmailSignup variant="band" />
      </div>
    </div>
  )
};
