export interface IRenderOptions {
	props: React.HTMLAttributes<HTMLLIElement>;
	option: string;
	inputValue: string;
}

export interface ISearchProps {
	options: string[];
	onInputChange: (value: string | undefined) => void;
}
