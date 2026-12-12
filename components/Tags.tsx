type TagsProps = { items: string[] };

export function Tags({ items }: TagsProps) {
  return <ul className="tags" role="list">{items.map(item => <li key={item}>{item}</li>)}</ul>;
}
