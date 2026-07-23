import { useDebouncedCallback } from 'use-debounce';
import css from './SearchBox.module.css'
interface SearchBoxProps {
    onChangeValue: (search: string) => void
}
export default function SearchBox({onChangeValue}: SearchBoxProps) {
const handleChange = useDebouncedCallback((event: React.ChangeEvent<HTMLInputElement>) => onChangeValue(event.target.value), 400)

  return <input className={css.input} type="text" placeholder="Search notes" onChange={handleChange}/>;
}
