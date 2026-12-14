import { useEffect, useState } from 'react';
import { Checkbox } from '@mui/material';

import { IEmployeeFilter } from 'interfaces/IEmployeeFilter';
import { IFEmployee } from 'interfaces/IFilters';

import { ModalProps } from 'components/common/common-modal/CommonModal';
import CommonModal from 'components/common/common-modal';
import CommonEmptySearch from 'components/common/common-empty-search/CommonEmptySearch';

import './style.scss';

interface FilterModalProps extends ModalProps {
	filterQuery: object | undefined;
	setFilterQuery: React.Dispatch<React.SetStateAction<object | undefined>>;
	filterData: object | any | undefined;
	setFilterData: React.Dispatch<React.SetStateAction<IEmployeeFilter<IFEmployee> | undefined>>;
}

const FilterModal = (props: FilterModalProps) => {
	const { data, setFilterData } = props;
	const [checkedIds, setCheckedIds] = useState<object[]>([]);
	useEffect(() => {
		if (data) {
			setFilterData(data);
			setCheckedIds(
				Object.keys(data)?.map((key, index) => {
					return { [key]: [] };
				})
			);
		}
	}, [data, setFilterData]);

	const closeModal = (e: any) => {
		props.onRequestClose && props.onRequestClose(e);
	};

	const handleToggleCheckedFilter = (
		e: React.ChangeEvent<HTMLInputElement>,
		id: string,
		key: string | number,
		i: number
	) => {
		const idsSnapshot: any = checkedIds.find((it, i) => Object.keys(it)?.find((k) => k === key));
		const otherSnap: any = checkedIds.filter((it, i) => Object.keys(it)?.find((k) => k !== key));
		const valueSnapshot = idsSnapshot[key];
		const index = valueSnapshot.findIndex((value: any) => value === id);
		if (index === -1) {
			setCheckedIds([...otherSnap, { [key]: [...valueSnapshot, id] }]);
		} else {
			setCheckedIds([
				...otherSnap,
				{ [key]: [...valueSnapshot.filter((it: string) => it !== id)] },
			]);
		}
	};

	const handleFilterData = async (e: React.MouseEvent<Element, MouseEvent>) => {
		let newData = {};
		for (let i = 0; i < checkedIds.length; i++) {
			const key: string[] | any = Object.keys(checkedIds[i]);
			const value: string[] = Object.values(checkedIds[i]);
			newData = {
				...newData,
				[key]: value,
			};
		}
		props.setFilterQuery(newData);
		closeModal(e);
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
																checked={checkedIds.some((it: any, i) => {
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
					<button className='btn primary' onClick={handleFilterData}>
						Apply
					</button>
				</div>
			</div>
		</CommonModal>
	);
};

export default FilterModal;
