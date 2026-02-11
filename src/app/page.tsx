import Hero from "@/components/Hero";
import StorySection from "@/components/StorySection";
import Gallery from "@/components/Gallery";
import NarrativeSection from "@/components/NarrativeSection";
import ScrollingGallery from "@/components/ScrollingGallery";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="min-h-screen bg-black overflow-x-hidden">
      <Hero />

      <div className="relative z-10 bg-white dark:bg-black space-y-0">
        <StorySection
          title="The Beginning"
          description=""
          videoSrc="/story-video-1.mp4"
          isFullScreen
        />
        <NarrativeSection>
          {`I still remember the very first day we met.
But truthfully, my story with you started even before that.

Long before we ever stood face to face, I was already rooting for you. I was already admiring you from a distance, already hyping you up like someone who knew, deep down, that you were special.

I was a genuine fan before the introduction, before the conversations, before the moment our worlds finally crossed. And somehow, without fully understanding how, I already knew you were going to matter to me in a way no one else ever had.

From the very start, something felt familiar, like recognition, not discovery. Like my heart had met yours long before my eyes did.

To everyone who saw you from a distance, they saw a hard girl. They saw strength. They saw toughness. They saw someone who had it all together and did not need anyone.

But I saw something else.

I saw softness beneath the strength. I saw a gentle heart wrapped in resilience. I saw love at your core, pure, intentional, and endlessly kind.

I saw a woman who had learned to be strong, not because she wanted to be hard, but because life asked her to be. And behind all of that strength was someone who simply wanted to be loved gently.

Someone who deserved to be treated like the baby girl she truly is. Pampered. Protected. Chosen every single day.

Showered with love, care, and reassurance, not because she asked for it, but because she deserved it.

I have always known that we were meant to be close. That our connection would not be ordinary or accidental. We balance each other in ways that feel natural and effortless.

Yin and Yang.
Different, yet perfectly aligned.

That was the beginning.
The start of something that had always been waiting to happen.`}
        </NarrativeSection>

        <ScrollingGallery />

        <StorySection
          title="Growing Together"
          description=""
          imageSrc="/story-2.jpeg" // Renamed from WhatsApp Image
          imageAlt="Adventures together"
          isFullScreen
        />

        <NarrativeSection>
          {`Every day with you has been an adventure. Not because everything was perfect, but because it was real. Because we chose to walk through each moment together, no matter what it looked like.

Through the highs and the lows, your hand has been the only one I ever wanted to hold. When things were good, you made them brighter. When things were hard, you made them bearable. You have this quiet way of making everything feel better just by being you.

We have been through things that would have broken a lot of people. Moments of uncertainty, pressure, and circumstances that tested our patience, our strength, and our faith in each other.

But we did not walk away.

We stayed. We talked. We learned. We grew.

You have supported me in ways I never even knew I needed. You believe in my dreams and my goals, even on days when I doubt myself. You check on me, push me gently, and make sure I am doing well. The way you love me is different, deeper, and more intentional than anything I have ever felt.

And watching you grow has been one of the most beautiful parts of loving you.

You have evolved in every area of your life, becoming stronger, wiser, and more grounded with time. As the firstborn daughter, carrying responsibility for four siblings, you lead with genuine love, care, and tenderness. You show strength without hardness, leadership without ego, and love without condition.

Through thick and thin, side by side, choosing love even when it was not easy, choosing each other even when the world felt heavy. With every challenge, we did not drift apart, we grew closer.

Growing with you has taught me that love is not just about the happy moments. It is about showing up, holding on, and building something stronger together, one day at a time.`}
        </NarrativeSection>

        <ScrollingGallery />

        <StorySection
          title="To The Future"
          description=""
          videoSrc="/future-video.mp4"
          isFullScreen
        />

        <NarrativeSection>
          {`When I think about the future, I do not see something uncertain or distant. I see you. I see us, building a life rooted in love, faith, and intention.

I see a family built on warmth and laughter. A home filled with peace, understanding, and children who are loved deeply and raised with purpose. Children who grow up knowing what love looks like, not just in words, but in the way we treat each other every day.

I see us making an impact through our relationship. Loving in a way that inspires people, supporting one another in a way that reminds others that healthy love is possible. Showing the world that partnership can be soft, strong, and God-centered all at once.

I promise to choose you over and over again. In every season, in every version of life, even when things change or get hard. I will stand in your corner, supporting your dreams, your goals, and the woman you continue to become. Your wins will always be my wins.

You will never have to fear walking this life alone. You will never have to wonder if someone is truly on your side. After God, it is me. I will show up, protect your heart, and love you with consistency and intention.

I want to build a future where you feel safe enough to dream freely, confident enough to grow boldly, and loved enough to rest when you need to. A future where we grow old still choosing each other, still laughing, still grateful that our paths crossed.

This is more than a plan.
It is a commitment.
A promise.
A lifetime.

And no matter what the future holds, my choice will always be you.`}
        </NarrativeSection>

        <ScrollingGallery />

        <NarrativeSection>
          {`Today, I celebrate you.
Not just the day you were born, but the light you bring into every space you step into, and the love you pour so effortlessly into the lives around you.

You are grace wrapped in strength, softness carried with courage, and love expressed in the most genuine way. Knowing you, loving you, and growing with you has been one of the greatest gifts of my life.

On your birthday, I wish you peace that settles your heart, joy that fills your days, and love that surrounds you from every direction. May your dreams continue to unfold beautifully, and may every step you take be guided by purpose, favor, and faith.

Thank you for being you. For your kindness, your resilience, your tenderness, and the way you love so deeply. Thank you for choosing me, for standing with me, and for letting me love you in return.

As you begin another year, I want you to know this, today and always. You are deeply loved, endlessly cherished, and never alone. I am here, I am grateful, and I am choosing you, again and again.

Happy Birthday, my baby girl.
My heart, my peace, my forever.`}
        </NarrativeSection>

        <Gallery />
      </div>
      <Footer />
    </main>
  );
}
