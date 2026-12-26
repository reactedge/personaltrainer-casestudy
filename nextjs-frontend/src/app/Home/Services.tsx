import Image from "next/image";
import CardContent from "@/components/CardContent";
import Arrow from "@/components/Arrow";

const options = [
  ["One-to-one coaching", "Work with me in Poole on a plan built around your goals. Get feedback on your technique with every set."],
  ["Small group sessions", "Train alongside others in Poole. We’ll work through strength and conditioning exercises at a pace that suits you."],
  ["Online training", "Follow a personalised programme at home or in your gym, with regular check-ins to review progress and adjust your workouts."],
];

export default function Services() {
  return (
    <section id="services" className="wrap block" aria-labelledby="training">
      <p className="label">Services</p>
      <h2 id="training">Ways to train with me</h2>
      <div className="gridcards">
        {options.map(([name, text], i) => (
          <CardContent key={name}>
            <Image src={`/training-${i}.webp`} width={900} height={500} alt="" />
            <h3>{name}</h3>
            <p>{text}</p>
            <a href="#contact" aria-label={`Enquire about ${name}`}>Enquire now <Arrow /></a>
          </CardContent>
        ))}
      </div>
    </section>
  );
}
