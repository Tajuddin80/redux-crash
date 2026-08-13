import { useSelector, useDispatch } from 'react-redux';
import { decrement, increment, incrementByAmount } from './store/counterSlice';
import { Button } from './components/ui/button';

export default function Counter() {

    // Here using the name from the slice.
    const count = useSelector((state: { counter: { value: number } }) => state.counter.value);
    const dispatch = useDispatch();

    return (
        <div className='flex items-center gap-2'>
            <h2 className='text-2xl font-bold'>Count: {count}</h2>
            <Button className='bg-black text-white rounded-xl cursor-pointer' onClick={() => dispatch(increment())}>+1</Button>
            <Button className='bg-black text-white rounded-xl cursor-pointer' onClick={() => dispatch(decrement())}>-1</Button>
            <Button className='bg-black text-white rounded-xl cursor-pointer' onClick={() => dispatch(incrementByAmount(5))}>+5</Button>
        </div>
    );
} 