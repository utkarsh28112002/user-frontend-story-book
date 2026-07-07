import type { Meta, StoryObj } from "@storybook/react";
import { fn } from "@storybook/test";
import { Calendar, Phone, ShieldCheck, Trash2 } from "lucide-react";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger
} from "@/components/molecules/Dialog";
import { Button } from "@/components/atoms/Button";
import { Input } from "@/components/atoms/Input";
import { Textarea } from "@/components/atoms/Textarea";
import { attachSource } from "../withSource";
import __src from "!!raw-loader!../../components/molecules/Dialog.tsx";

/**
 * `Dialog` is the modal molecule — a Radix-powered panel for lead/enquiry forms,
 * confirmations and short interrupting flows on the Super Schools user side.
 *
 * ### Anatomy
 * | Part | Role |
 * | --- | --- |
 * | `Dialog` (Root) | Owns open state (`defaultOpen` / controlled `open`). |
 * | `DialogTrigger` | Element that opens it (`asChild` to wrap a `Button`). |
 * | `DialogContent` | Centered card — portals, dims + blurs the page, traps focus, renders the close (X). |
 * | `DialogHeader` / `DialogTitle` / `DialogDescription` | Accessible heading + subcopy. |
 * | `DialogFooter` | Right-aligned action row (stacks on mobile). |
 * | `DialogClose` | Any element that dismisses (the X, Cancel, etc.). |
 *
 * ### When to use
 * Enquiry / "Request a callback" lead form, "Book a visit", claim/verify prompts,
 * and destructive confirmations. For full-height mobile flows prefer a BottomSheet.
 *
 * ### Accessibility
 * `role="dialog"` + `aria-modal`, focus trapped inside and restored to the trigger
 * on close, `Escape` and overlay-click dismiss, and `aria-labelledby` /
 * `aria-describedby` wired to `DialogTitle` / `DialogDescription`. Always include a
 * `DialogTitle` (use `sr-only` if it should be visually hidden).
 */
const meta = {
  title: "Molecules/Dialog",
  component: Dialog,
  parameters: {
    layout: "centered",
    docs: {
      description: {
        component:
          "Radix modal dialog — title/description/close/footer, focus trap, dimmed+blurred overlay, Escape & overlay-click dismiss. Stories always open via a trigger or `defaultOpen`."
      }
    }
  },
  argTypes: {
    open: { description: "Controlled open state.", control: false, table: { type: { summary: "boolean" } } },
    defaultOpen: {
      description: "Uncontrolled initial open state.",
      control: "boolean",
      table: { type: { summary: "boolean" }, defaultValue: { summary: "false" } }
    },
    modal: {
      description: "Trap focus & block the page behind (Radix default).",
      control: "boolean",
      table: { type: { summary: "boolean" }, defaultValue: { summary: "true" } }
    },
    onOpenChange: { action: "openChange", table: { disable: true } },
    children: { control: false, table: { disable: true } }
  },
  args: { onOpenChange: fn() }
} satisfies Meta<typeof Dialog>;

attachSource(meta, __src);
export default meta;
type Story = StoryObj<typeof meta>;

/** The default lead-enquiry dialog, opened from a primary CTA. */
export const Playground: Story = {
  render: (args) => (
    <Dialog {...args}>
      <DialogTrigger asChild>
        <Button leftIcon={<Phone className="h-4 w-4" />}>Enquire now</Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Request a callback</DialogTitle>
          <DialogDescription>
            Share your details and Sunshine Montessori, Indiranagar will reach out about
            admissions for ages 2–6.
          </DialogDescription>
        </DialogHeader>
        <form className="grid gap-4" onSubmit={(e) => e.preventDefault()}>
          <Input label="Parent name" placeholder="e.g. Ananya Rao" required />
          <Input label="Mobile number" type="tel" placeholder="+91 98xxxxxx" required />
          <Textarea label="Message (optional)" placeholder="Preferred visit time, child's age…" rows={3} />
          <DialogFooter>
            <DialogClose asChild>
              <Button type="button" variant="ghost">
                Cancel
              </Button>
            </DialogClose>
            <Button type="submit">Send enquiry</Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
};

/** Opens on mount so the panel, overlay and layout are visible in the docs grid. */
export const DefaultOpen: Story = {
  args: { defaultOpen: true },
  render: (args) => (
    <Dialog {...args}>
      <DialogTrigger asChild>
        <Button variant="outline">Reopen enquiry</Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Request a callback</DialogTitle>
          <DialogDescription>
            We&apos;ll connect you with Little Explorers Preschool, Koramangala.
          </DialogDescription>
        </DialogHeader>
        <form className="grid gap-4" onSubmit={(e) => e.preventDefault()}>
          <Input label="Parent name" placeholder="e.g. Rahul Mehta" required />
          <Input label="Mobile number" type="tel" placeholder="+91 98xxxxxx" required />
          <DialogFooter>
            <DialogClose asChild>
              <Button type="button" variant="ghost">
                Cancel
              </Button>
            </DialogClose>
            <Button type="submit">Send enquiry</Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
};

/** Two-button confirmation — no form, destructive primary action. */
export const Confirmation: Story = {
  render: (args) => (
    <Dialog {...args}>
      <DialogTrigger asChild>
        <Button variant="danger" leftIcon={<Trash2 className="h-4 w-4" />}>
          Remove saved school
        </Button>
      </DialogTrigger>
      <DialogContent className="max-w-md">
        <DialogHeader>
          <DialogTitle>Remove from saved?</DialogTitle>
          <DialogDescription>
            Sunshine Montessori will be removed from your shortlist. You can save it again anytime.
          </DialogDescription>
        </DialogHeader>
        <DialogFooter>
          <DialogClose asChild>
            <Button variant="ghost">Keep it</Button>
          </DialogClose>
          <DialogClose asChild>
            <Button variant="danger">Remove</Button>
          </DialogClose>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
};

/** "Book a visit" flow with a select-free scheduling summary and a positive CTA. */
export const BookVisit: Story = {
  render: (args) => (
    <Dialog {...args}>
      <DialogTrigger asChild>
        <Button variant="secondary" leftIcon={<Calendar className="h-4 w-4" />}>
          Book a visit
        </Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Book a campus visit</DialogTitle>
          <DialogDescription>
            Bright Beginnings, Baner (Pune) hosts guided tours on weekday mornings.
          </DialogDescription>
        </DialogHeader>
        <div className="rounded-lg bg-accent p-4 text-[13px] text-ink-2">
          <div className="flex items-center gap-2 font-semibold text-foreground">
            <ShieldCheck className="h-4 w-4 text-success" aria-hidden />
            Verified preschool
          </div>
          <p className="mt-1">Fees from Rs 78,000 / year · Ages 2–6 · Montessori curriculum</p>
        </div>
        <form className="grid gap-4" onSubmit={(e) => e.preventDefault()}>
          <Input label="Parent name" placeholder="e.g. Meera Nair" required />
          <Input label="Preferred date" type="date" required />
          <DialogFooter>
            <DialogClose asChild>
              <Button type="button" variant="ghost">
                Not now
              </Button>
            </DialogClose>
            <Button type="submit" variant="success">
              Confirm visit
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
};

/** Overview of the common dialog shapes side by side, each with a real trigger. */
export const AllVariants: Story = {
  parameters: { layout: "padded", controls: { disable: true } },
  render: () => (
    <div className="flex flex-wrap items-center gap-4">
      <Dialog>
        <DialogTrigger asChild>
          <Button>Enquiry form</Button>
        </DialogTrigger>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Request a callback</DialogTitle>
            <DialogDescription>Sunshine Montessori, Bengaluru · Ages 2–6.</DialogDescription>
          </DialogHeader>
          <Input label="Mobile number" type="tel" placeholder="+91 98xxxxxx" required />
          <DialogFooter>
            <DialogClose asChild>
              <Button variant="ghost">Cancel</Button>
            </DialogClose>
            <Button>Send</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      <Dialog>
        <DialogTrigger asChild>
          <Button variant="danger">Confirmation</Button>
        </DialogTrigger>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle>Remove from saved?</DialogTitle>
            <DialogDescription>This removes it from your shortlist.</DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <DialogClose asChild>
              <Button variant="ghost">Keep it</Button>
            </DialogClose>
            <DialogClose asChild>
              <Button variant="danger">Remove</Button>
            </DialogClose>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      <Dialog>
        <DialogTrigger asChild>
          <Button variant="outline">No close button</Button>
        </DialogTrigger>
        <DialogContent hideClose>
          <DialogHeader>
            <DialogTitle>Verify your number</DialogTitle>
            <DialogDescription>
              Enter the OTP sent to your mobile to claim this preschool.
            </DialogDescription>
          </DialogHeader>
          <Input label="OTP" inputMode="numeric" placeholder="6-digit code" required />
          <DialogFooter>
            <DialogClose asChild>
              <Button variant="ghost">Cancel</Button>
            </DialogClose>
            <Button variant="success">Verify</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  )
};
