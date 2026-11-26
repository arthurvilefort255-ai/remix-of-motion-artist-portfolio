import { useEffect } from "react";
import { motion, useReducedMotion } from "framer-motion";

export function PersonalLetter() {
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    if (document.getElementById("personal-letter-fonts")) return;
    const fonts = document.createElement("link");
    fonts.id = "personal-letter-fonts";
    fonts.rel = "stylesheet";
    fonts.href = "https://fonts.googleapis.com/css2?family=Caveat:wght@400;500&family=Cormorant+Garamond:wght@400;500&display=swap";
    document.head.appendChild(fonts);
  }, []);

  return (
    <section className="personal-letter" aria-labelledby="personal-letter-title">
      <motion.article
        className="personal-letter__paper"
        initial={reducedMotion ? false : { opacity: 0, y: 16, rotateX: 3 }}
        whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
        viewport={{ once: true, amount: 0.1 }}
        transition={{ duration: 1.3, ease: [0.22, 1, 0.36, 1] }}
      >
        <h2 id="personal-letter-title" className="personal-letter__title">UMA CARTA PARA GUARDAR</h2>
        <div className="personal-letter__body" lang="en">
          <p>I don’t know if it’s because the idea of leaving is starting to feel more real, but lately I’ve found myself noticing things I used to take for granted: the familiar streets, the places where I know every corner, the people I run into without ever having to make plans, and the conversations that begin without any particular reason. These things are so ordinary that I rarely think about holding on to them, yet now I find myself wondering what it will feel like when they’re no longer part of my everyday life.</p>
          <p>I think that’s where this project began. I want to photograph these moments while I’m still here, not just the beautiful or significant ones, but also the ordinary days that seem much like any other, because perhaps they are the ones that best tell the story of my life at this particular moment. I don’t expect a photograph to preserve everything, but I like the thought that, years from now, a single image might bring back something my memory can no longer quite reach: someone’s face, a familiar place, or simply the feeling of belonging to a life I once knew.</p>
          <p>I also hope that others might find something of themselves in these images. They don’t need to know the people or places I’m photographing; perhaps all it takes is for a photograph to remind them of someone they miss or a time in their own lives. I suppose, in the end, I’m simply trying to pay closer attention to what I have now, before distance makes me realize just how much it meant to me.</p>
        </div>
        <p className="personal-letter__signature" lang="en">
          <span>With love,</span>
          <span>Arthur Vilefort</span>
        </p>
      </motion.article>
    </section>
  );
}