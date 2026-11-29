export function getClassicalNahuatlNncPredicateBoundaryCarrier(slots = {}) {
      // The §58.3 rock-medicine characteristic noun shortens its final yō
      // before the possessive zero dyad (§40). Preserve yō in the formula.
      if (slots.predicate?.stem === "te-pah-yō"
        && slots.state?.nuclearPossessorRole === "nuclear-basic-possessor"
        && slots.number?.num1 === "0" && slots.number?.num2 === "0") {
        return "te-pah-yo";
      }
      // Andrews 2.3: preserve the underlying stem while realizing the -h boundary.
      return slots.number?.num2 === "h"
        && ["0", "Ø", "⎕", ""].includes(slots.number?.num1 || "")
          ? String(slots.predicate?.stem || "").replace(/[āēīō]$/u,
              vowel => ({ā: "a", ē: "e", ī: "i", ō: "o"})[vowel])
          : slots.predicate?.stem;
    }
