import { FormControl, MenuItem, Select, SelectChangeEvent } from '@mui/material';
import './style.scss';

interface SelectDropdownProps {
	options: string[];
	value: string;
	onChange: (e: SelectChangeEvent<string>) => void;
}

const SelectDropdown = ({ options, value, onChange }: SelectDropdownProps) => {
	return (
		<FormControl variant='standard' fullWidth>
			<Select disableUnderline value={value} onChange={onChange}>
				{options.length
					? options.map((value: any) => (
							<MenuItem key={value} value={value}>
								{value}
							</MenuItem>
					  ))
					: null}
			</Select>
		</FormControl>
	);
};

export default SelectDropdown;
