import type { Meta, StoryObj } from "@storybook/react";
import { fn } from "@storybook/test";
import { BookOpen, CircleCheck, Wallet } from "lucide-react";
import { ArticleCard } from "@/components/molecules/ArticleCard";
import { attachSource } from "../withSource";
import __src from "!!raw-loader!../../components/molecules/ArticleCard.tsx";

/**
 * `ArticleCard` surfaces parent-decision guides and background reading. It grounds two
 * production patterns: the detail-page `.article-card` (gradient icon art + category +
 * read-time + title + excerpt) and the homepage guide cards (16:10 image + icon chip +
 * "Read guide" CTA).
 *
 * - **Image cards** → pass `image` for the homepage 16:10 look.
 * - **Icon-art cards** → omit `image`; pick a `tone` (`blue` / `green` / `amber` / `red`).
 *
 * The whole card is one hover-lifting anchor — give it an `href`, or wire `onClick`.
 */
const meta = {
  title: "Molecules/ArticleCard",
  component: ArticleCard,
  parameters: {
    layout: "centered",
    docs: {
      description: {
        component:
          "Parent-guide card: gradient icon art OR 16:10 cover image, category + read-time meta, title, excerpt and a Read-guide CTA."
      }
    }
  },
  argTypes: {
    tone: {
      control: "inline-radio",
      options: ["blue", "green", "amber", "red"],
      table: { defaultValue: { summary: "blue" } }
    },
    image: { control: "text" },
    cta: { control: "text" },
    icon: { control: false }
  },
  args: {
    title: "How to choose the right preschool in India",
    excerpt:
      "The 15 questions to ask on every campus visit — and what good answers actually look like.",
    category: "Decision guide",
    readTime: "8 min read",
    cta: "Read guide",
    href: "/guides/how-to-choose-a-preschool/",
    onClick: fn()
  }
} satisfies Meta<typeof ArticleCard>;

attachSource(meta, __src);
export default meta;
type Story = StoryObj<typeof meta>;

/** Interactive playground — toggle tone, swap in an image, edit the CTA. */
export const Playground: Story = {
  render: (args) => (
    <div className="w-[320px]">
      <ArticleCard {...args} />
    </div>
  )
};

/** Detail-page default: gradient icon art, no image ("Background reading"). */
export const IconArt: Story = {
  render: (args) => (
    <div className="w-[320px]">
      <ArticleCard {...args} />
    </div>
  )
};

/** Homepage look: 16:10 cover image, blue icon chip and "Read guide" CTA. */
export const WithImage: Story = {
  args: {
    image:
      "https://images.unsplash.com/photo-1587654780291-39c9404d746b?auto=format&fit=crop&w=640&q=60",
    imageAlt: "Children at a preschool activity table"
  },
  render: (args) => (
    <div className="w-[320px]">
      <ArticleCard {...args} />
    </div>
  )
};

/** Shorter "Read" CTA for dense, in-context placements. */
export const ShortCta: Story = {
  args: {
    tone: "green",
    icon: <CircleCheck className="h-[42px] w-[42px]" strokeWidth={2} aria-hidden />,
    title: "Is your child ready for preschool?",
    excerpt:
      "A simple readiness checklist across language, motor, social and self-care milestones.",
    category: "Checklist",
    readTime: "5 min read",
    cta: "Read",
    href: "/guides/preschool-readiness-checklist/"
  },
  render: (args) => (
    <div className="w-[320px]">
      <ArticleCard {...args} />
    </div>
  )
};

/** The four gradient tones used for image-less icon-art cards. */
export const Tones: Story = {
  parameters: { controls: { disable: true } },
  render: () => (
    <div className="grid max-w-[720px] grid-cols-2 gap-5">
      <ArticleCard
        tone="blue"
        category="Decision guide"
        readTime="8 min read"
        title="How to choose the right preschool in India"
        excerpt="The 15 questions to ask on every campus visit — and what good answers look like."
        href="/guides/how-to-choose-a-preschool/"
        onClick={fn()}
      />
      <ArticleCard
        tone="green"
        icon={<CircleCheck className="h-[42px] w-[42px]" strokeWidth={2} aria-hidden />}
        category="Checklist"
        readTime="5 min read"
        title="Is your child ready for preschool?"
        excerpt="A simple readiness checklist across language, motor, social and self-care milestones."
        href="/guides/preschool-readiness-checklist/"
        onClick={fn()}
      />
      <ArticleCard
        tone="amber"
        category="Comparison"
        readTime="6 min read"
        title="Daycare vs preschool — which does your child need?"
        excerpt="How the two differ on hours, learning and cost, and when each one makes sense."
        href="/guides/daycare-vs-preschool/"
        onClick={fn()}
      />
      <ArticleCard
        tone="red"
        icon={<Wallet className="h-[42px] w-[42px]" strokeWidth={2} aria-hidden />}
        category="Money"
        readTime="7 min read"
        title="Preschool fees — the full cost picture"
        excerpt="Beyond the headline fee: admission, kit, transport and the hidden add-ons to budget for."
        href="/guides/preschool-fees-india/"
        onClick={fn()}
      />
    </div>
  )
};

/** Responsive guide grid, as parents see it on the homepage and detail page. */
export const Grid: Story = {
  parameters: { controls: { disable: true }, layout: "padded" },
  render: () => (
    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
      <ArticleCard
        image="https://images.unsplash.com/photo-1587654780291-39c9404d746b?auto=format&fit=crop&w=640&q=60"
        imageAlt="Parents touring a preschool campus"
        icon={<BookOpen className="h-5 w-5" strokeWidth={2} aria-hidden />}
        category="Decision guide"
        readTime="8 min read"
        title="How to choose the right preschool in India"
        excerpt="The 15 questions to ask on every campus visit — and what good answers actually look like."
        href="/guides/how-to-choose-a-preschool/"
        onClick={fn()}
      />
      <ArticleCard
        image="https://images.unsplash.com/photo-1543269865-cbf427effbad?auto=format&fit=crop&w=640&q=60"
        imageAlt="Rupee notes and a calculator"
        icon={<Wallet className="h-5 w-5" strokeWidth={2} aria-hidden />}
        category="Money"
        readTime="7 min read"
        title="Preschool fees — the full cost picture"
        excerpt="Beyond the headline fee: admission, kit, transport and the hidden add-ons to budget for."
        cta="Read guide"
        href="/guides/preschool-fees-india/"
        onClick={fn()}
      />
      <ArticleCard
        tone="green"
        icon={<CircleCheck className="h-[42px] w-[42px]" strokeWidth={2} aria-hidden />}
        category="Checklist"
        readTime="4 min read"
        title="15 questions to ask on a preschool visit"
        excerpt="Print this list and take it with you — the answers reveal far more than the tour does."
        cta="Read"
        href="/guides/preschool-visit-questions/"
        onClick={fn()}
      />
    </div>
  )
};
