import { MinusIcon, PlusIcon } from "@radix-ui/react-icons";

export default function CountButton({ count, setCount, type, locked }) {
  function handleClick(event) {
    setCount(() => {
      if (type === "minus") {
        const newCount = count - 1;
        if (newCount < 0) {
          return 0;
        } else {
          return newCount;
        }
      } else {
        const newCount = count + 1;
        if (newCount > 5) {
          return 5;
        }
        return newCount;
      }
    });

    event.currentTarget.blur();
  }
  return (
    <button disabled={locked} onClick={handleClick} className="count-btn">
      {/* {type === "minus" ? (
        <MinusIcon className="count-btn-icon" />
      ) : (
        <PlusIcon className="count-btn-icon" />
      )} */}

      {type === "minus" && <MinusIcon className="count-btn-icon" />}
      {type === "plus" && <PlusIcon className="count-btn-icon" />}
    </button>
  );
}
