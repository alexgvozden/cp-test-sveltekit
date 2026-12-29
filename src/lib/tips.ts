export type Tip = { title: string; text: string };

export const tips: Tip[] = [
  { title: 'Pack light', text: 'One bag you can carry up the stairs is enough for a week.' },
  { title: 'Eat early', text: 'Kitchens near the station are quiet before seven.' },
  { title: 'Walk first', text: 'See the old town on foot before you buy a day ticket.' },
];

/** The tip shown after `index` presses. */
export function tipAt(index: number): string {
  const tip = tips[((index % tips.length) + tips.length) % tips.length];
  return tip.title + ': ' + tip.text;
}
