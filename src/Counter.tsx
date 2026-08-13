import { decrement, increment, incrementByAmount } from "./redux/counterSlice";
import { Button } from "./components/ui/button";
import { useAppDispatch, useAppSelector } from "./redux/hooks";

export default function Counter() {
  // Here using the name from the slice.
  const value = useAppSelector((state) => state.counter.value);
  const dispatch = useAppDispatch();

  return (
    <div className="flex items-center gap-2">
      <h2 className="text-2xl font-bold">Count: {value}</h2>
      <Button
        className="bg-black text-white rounded-xl cursor-pointer"
        onClick={() => dispatch(increment())}
      >
        +1
      </Button>
      <Button
        className="bg-black text-white rounded-xl cursor-pointer"
        onClick={() => dispatch(decrement())}
      >
        -1
      </Button>
      <Button
        className="bg-black text-white rounded-xl cursor-pointer"
        onClick={() => dispatch(incrementByAmount(5))}
      >
        +5
      </Button>
    </div>
  );
}
