import { Autocomplete, InputAdornment, TextField } from '@mui/material';
import { IRenderOptions, ISearchProps } from 'interfaces/IAutocomplete';
import { UseDebounce } from 'hooks/useDebounceHook';

import { ReactComponent as SearchIcon } from 'assets/images/icons/search.svg';

import parse from 'autosuggest-highlight/parse';
import match from 'autosuggest-highlight/match';

import './style.scss';

const Li = ({ props, option, inputValue }: IRenderOptions) => {
	const matches = match(option, inputValue, { insideWords: true });
	const parts = parse(option, matches);

	return (
		<li {...props}>
			<div>
				{parts.map((part, index) => (
					<span
						key={index}
						style={{
							fontWeight: part.highlight ? 700 : 400,
						}}>
						{part.text}
					</span>
				))}
			</div>
		</li>
	);
};

const Search = (props: ISearchProps) => {
	const debounceChangeQuery = UseDebounce((e: any, value: string) => {
		props.onInputChange(value.toLowerCase());
	}, 1000);

	return (
		<Autocomplete
			id='common-search'
			size='small'
			freeSolo
			openOnFocus
			blurOnSelect
			clearOnEscape
			options={props.options}
			onInputChange={debounceChangeQuery}
			getOptionLabel={(option) => option}
			renderInput={(params) => (
				<TextField
					{...params}
					placeholder='Search by name'
					margin='normal'
					variant='outlined'
					InputProps={{
						...params.InputProps,
						startAdornment: <InputAdornment position='start' children={<SearchIcon />} />,
					}}
				/>
			)}
			renderOption={(props, option, { inputValue }) => {
				return <Li key={option} props={props} option={option} inputValue={inputValue} />;
			}}
		/>
	);
};

export default Search;
