import React from "react";
import {SiteFooter, SiteHeader} from "@/components/layout";
import {
    AspectRatioCardPreview,
    ButtonCardPreview,
    CarouselCardPreview,
    ChecklistCardPreview,
    ComponentCard,
    CounterCardPreview,
    CreateMenuCardPreview,
    FluidSearchCardPreview,
    FolderCardPreview,
    FolderTrayPreview,
    HeatWordCardPreview,
    HeatmapCardPreview,
    ImageAccordionCardPreview,
    LabelInputCardPreview,
    LabelTextareaCardPreview,
    LikeCardPreview,
    PaletteCardPreview,
    SaveCardPreview,
    SeekCardPreview,
    SelectBarCardPreview,
    StackCardPreview,
    TimeScrubberCardPreview,
    ToggleCardPreview,
    WakeSliderCardPreview,
} from "@/components/showcase";

type CardHeight = 260 | 300 | 320 | 340 | 350 | 360 | 420 | 440;

interface ComponentCardConfig {
    title: string;
    href: string;
    height: CardHeight;
    preview: React.ReactNode;
}

const HEIGHT_CLASSES: Record<CardHeight, string> = {
    260: "h-[260px]",
    300: "h-[300px]",
    320: "h-[320px]",
    340: "h-[340px]",
    350: "h-[350px]",
    360: "h-[360px]",
    420: "h-[420px]",
    440: "h-[440px]",
};

// Source order maps left-to-right across the columns. Each card's row span
// includes its 20px bottom gap, so cards stack tightly in a masonry pattern.
const ROW_UNIT_PX = 10;
const CARD_GAP_PX = 20;

export default function ChromalineHomePage() {
    const cards: ComponentCardConfig[] = [
        {
            title: "Folder",
            href: "/components/folder",
            height: 340,
            preview: <FolderCardPreview/>,
        },
        {
            title: "Folder Tray",
            href: "/components/folder-tray",
            height: 440,
            preview: <FolderTrayPreview showControls={false}/>,
        },
        {
            title: "Heatmap",
            href: "/components/heatmap",
            height: 420,
            preview: <HeatmapCardPreview/>,
        },
        {
            title: "Wake Slider",
            href: "/components/wake-slider",
            height: 260,
            preview: <WakeSliderCardPreview/>,
        },
        {
            title: "Time Scrubber",
            href: "/components/time-scrubber",
            height: 340,
            preview: <TimeScrubberCardPreview/>,
        },
        {
            title: "Button",
            href: "/components/button",
            height: 260,
            preview: <ButtonCardPreview/>,
        },
        {
            title: "Checklist",
            href: "/components/checklist",
            height: 420,
            preview: <ChecklistCardPreview/>,
        },
        {
            title: "Palette",
            href: "/components/palette",
            height: 340,
            preview: <PaletteCardPreview/>,
        },
        {
            title: "Aspect Ratio",
            href: "/components/aspect-ratio",
            height: 420,
            preview: <AspectRatioCardPreview/>,
        },
        {
            title: "Stack",
            href: "/components/stack",
            height: 420,
            preview: <StackCardPreview/>,
        },
        {
            title: "Image Accordion",
            href: "/components/image-accordion",
            height: 420,
            preview: <ImageAccordionCardPreview/>,
        },
        {
            title: "Carousel",
            href: "/components/carousel",
            height: 420,
            preview: <CarouselCardPreview/>,
        },
        {
            title: "Seek",
            href: "/components/seek",
            height: 260,
            preview: <SeekCardPreview/>,
        },
        {
            title: "Fluid Search",
            href: "/components/fluid-search",
            height: 260,
            preview: <FluidSearchCardPreview/>,
        },
        {
            title: "Toggle",
            href: "/components/toggle",
            height: 260,
            preview: <ToggleCardPreview/>,
        },
        {
            title: "Counter",
            href: "/components/counter",
            height: 320,
            preview: <CounterCardPreview/>,
        },

        {
            title: "Label Input",
            href: "/components/label-input",
            height: 300,
            preview: <LabelInputCardPreview/>,
        },
        {
            title: "Label Textarea",
            href: "/components/label-textarea",
            height: 420,
            preview: <LabelTextareaCardPreview/>,
        },
        {
            title: "Select Bar",
            href: "/components/select-bar",
            height: 360,
            preview: <SelectBarCardPreview/>,
        },
        {
            title: "Like",
            href: "/components/like",
            height: 350,
            preview: <LikeCardPreview/>,
        },
        {
            title: "Save",
            href: "/components/save",
            height: 350,
            preview: <SaveCardPreview/>,
        },
        {
            title: "Create Menu",
            href: "/components/create-menu",
            height: 350,
            preview: <CreateMenuCardPreview/>,
        },
        {
            title: "Heat Word",
            href: "/components/heat-word",
            height: 420,
            preview: <HeatWordCardPreview/>,
        },

    ];

    return (
        <div
            className="flex min-h-screen flex-col bg-[#ffffff] font-sans text-[#17181a] transition-colors duration-200 selection:bg-slate-200 dark:bg-[#0a0a0a] dark:text-zinc-100 dark:selection:bg-zinc-800">
            {/* Top Minimal Navbar */}
            <SiteHeader/>

            {/* Main Canvas */}
            <main className="mx-auto w-full max-w-7xl flex-1 px-4 py-10 sm:px-6 md:px-8 md:py-16">
                {/* Minimal Section Header */}
                <div className="mb-10 text-center sm:text-left">
                    <h1 className="text-2xl font-bold tracking-tight text-slate-950 sm:text-3xl dark:text-white">
                        Components
                    </h1>
                    <p className="mt-1 text-xs text-slate-500 sm:text-sm dark:text-zinc-400">
                        Physical line-art components built with vector mathematics, solid colorways, and pointer
                        physics.
                    </p>
                </div>

                {/* Row-Major Interlocking Masonry Grid */}
                <div className="masonry-grid">
                    {cards.map((card) => (
                        <ComponentCard
                            key={card.href}
                            title={card.title}
                            href={card.href}
                            heightClassName={HEIGHT_CLASSES[card.height]}
                            style={{
                                gridRow: `span ${(card.height + CARD_GAP_PX) / ROW_UNIT_PX}`,
                            }}
                        >
                            {card.preview}
                        </ComponentCard>
                    ))}
                </div>
            </main>

            {/* Clean Minimal Footer */}
            <SiteFooter/>
        </div>
    );
}
