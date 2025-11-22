import Dot from "./Dot";

type Props = { title: string };

export default function Heading({ title }: Props) {
  return (
    <div className="flex px-3 gap-2 justify-start align-middle items-center pb-1">
      <Dot />
      <div className="">{title}</div>
    </div>
  );
}
