import { useEffect, memo } from "react";

type TextProps = {
  text: string;
  id: string;
  className?: string;
};

function Text(props: TextProps) {
  useEffect(() => {
    console.log("update text component", props.id);
  });
  return (
    <p id={props.id} className={props.className}>
      {props.text}
    </p>
  );
}

export default memo(Text);
