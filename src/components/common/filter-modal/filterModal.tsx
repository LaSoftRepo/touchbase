import { useEffect } from 'react';
import { Checkbox } from '@mui/material';

import { IEmployeeFilter } from 'interfaces/IEmployeeFilter';
import { IFEmployee } from 'interfaces/IFilters';

import { ModalProps } from 'components/common/common-modal/CommonModal';
import CommonModal from 'components/common/common-modal';
import CommonEmptySearch from 'components/common/common-empty-search/CommonEmptySearch';

import './style.scss';
import { handleFilterData } from './filterHandler';

interface FilterModalProps extends ModalProps {
	filterQuery: object | undefined;
	setFilterQuery: React.Dispatch<React.SetStateAction<object | undefined>>;
	filterData: object | any | undefined;
	setFilterData: React.Dispatch<React.SetStateAction<IEmployeeFilter<IFEmployee> | undefined>>;
	checkedIds: object | any | undefined;
	setCheckedIds: object | any | undefined;
	onRequestClose: any;
}

const FilterModal = (props: FilterModalProps) => {
	const { data, setFilterData, setCheckedIds } = props;

	useEffect(() => {
		if (data) {
			setFilterData(data);
			setCheckedIds(
				Object.keys(data)?.map((key, index) => {
					return { [key]: [] };
				})
			);
		}
	}, [data, setFilterData, setCheckedIds]);

	const closeModal = (e: any) => {
		props?.onRequestClose(e);
	};

	const handleToggleCheckedFilter = (
		e: React.ChangeEvent<HTMLInputElement>,
		id: string,
		key: string | number,
		i: number
	) => {
		const idsSnapshot: any = props.checkedIds.find((it: object[]) =>
			Object.keys(it)?.find((k) => k === key)
		);
		const otherSnap: any = props.checkedIds.filter((it: object[]) =>
			Object.keys(it)?.find((k) => k !== key)
		);
		const valueSnapshot = idsSnapshot[key];
		const index = valueSnapshot.findIndex((value: any) => value === id);
		if (index === -1) {
			setCheckedIds([...otherSnap, { [key]: [...valueSnapshot, id] }]);
		} else {
			setCheckedIds([...otherSnap, { [key]: valueSnapshot.filter((it: string) => it !== id) }]);
		}
	};

	return (
		<CommonModal {...props} style={{ content: { width: 480 } }}>
			<div className='filter-content'>
				<h4 className='text-medium'>Filter</h4>
				<div className='table'>
					{!!props.filterData &&
						Object.keys(props.filterData)?.map((key, index) => (
							<div className='table-content' key={index}>
								<header className='table-row'>
									<div className='table-cell'>{key}</div>
								</header>

								{!!key ? (
									<div className='table-data'>
										{
											// ANCHOR for filter type by key
											props?.filterData[key as keyof typeof props.filterData]?.map(
												(item: any, i: number) => (
													<div className='table-row' key={i}>
														<div className='table-cell'>
															<Checkbox
																inputProps={{ 'aria-label': 'user-list-checkbox' }}
																checked={props?.checkedIds.some((it: any) => {
																	const value: string[] | any = Object.values(it).find(
																		(its: any) => its
																	);
																	return Object.keys(it).includes(key) && value.includes(item.name);
																})}
																onChange={(e) =>
																	handleToggleCheckedFilter(e, item.name, key, index)
																}
																sx={{
																	paddingLeft: 0,
																}}
															/>
															{item.name}
														</div>
														<div className='table-cell'>{item.count}</div>
													</div>
												)
											)
										}
									</div>
								) : (
									<CommonEmptySearch />
								)}
							</div>
						))}
				</div>
				<div className='common-modal__action'>
					<button className='btn secondary' onClick={closeModal}>
						Cancel
					</button>
					<button
						className='btn primary'
						onClick={(e) =>
							handleFilterData(e, props?.checkedIds, props?.setFilterQuery, closeModal)
						}>
						Apply
					</button>
				</div>
			</div>
		</CommonModal>
	);
};

export default FilterModal;
