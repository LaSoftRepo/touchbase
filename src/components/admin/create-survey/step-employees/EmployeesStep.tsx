import React, { useState, useEffect, useCallback } from 'react';
import { Checkbox } from '@mui/material';

import { useGetUserNamesQuery, useGetUsersQuery } from 'services/common/usersApi';
import Search from 'components/common/input/search/Search';
import { useToggle } from 'hooks/useToggleHook';
import CommonEmptySearch from 'components/common/common-empty-search/CommonEmptySearch';
import { IEmployees } from 'interfaces/IEmployees';
import { IResponseItems } from 'interfaces/IResponse';

import './style.scss';

type QuestionsStepProps = {
	checkedEmployeesIds: string[];
	setCheckedEmployeesIds: (checkedEmployeesIds: string[]) => void;
	saveEmployees: (isHadleBack: boolean) => void;
	setIsLoading: (isLoading: boolean) => void;
	isUpdateSecondStep: boolean;
};

const EmployeesStep = ({
	checkedEmployeesIds,
	setCheckedEmployeesIds,
	saveEmployees,
	setIsLoading,
	isUpdateSecondStep,
}: QuestionsStepProps) => {
	const [searchQuery, setQuery] = useState<string | undefined>();
	const [checkedAll, setCheckedAll] = useState<boolean>(true);
	const [employees, setEmployees] = useState<IResponseItems<IEmployees> | undefined>();

	const { data: users, isLoading: isUsersLoading } = useGetUsersQuery({
		search: searchQuery,
		active_only: 1,
	});
	const { data: userNames, isLoading: isNamesLoading } = useGetUserNamesQuery({ active_only: 1 });
	const { open: fOpen } = useToggle();

	useEffect(() => {
		!isUpdateSecondStep && setIsLoading(isUsersLoading || isNamesLoading);
	}, [isUpdateSecondStep, isUsersLoading, isNamesLoading, setIsLoading]);

	useEffect(() => {
		if (users) setEmployees(users);
	}, [users]);

	const handleCheckedAll = useCallback(() => {
		if (!isUpdateSecondStep && employees?.items.length) {
			const allIds = employees.items.map(({ _id }) => _id);
			setCheckedEmployeesIds(allIds);
		}
		// eslint-disable-next-line react-hooks/exhaustive-deps
	}, [employees, setCheckedEmployeesIds]);

	useEffect(() => {
		handleCheckedAll();
	}, [handleCheckedAll]);

	const handleToggleCheckedAll = (event: React.ChangeEvent<HTMLInputElement>) => {
		const value = event.target.checked;

		if (value && employees?.items.length) {
			const allIds = employees?.items.map(({ _id }) => _id);
			setCheckedEmployeesIds(allIds);
		} else {
			setCheckedEmployeesIds([]);
		}

		setCheckedAll(value);
	};

	const handleToggleCheckedEmployee = (e: React.ChangeEvent<HTMLInputElement>, id: string) => {
		const idsSnapshot = [...checkedEmployeesIds];
		const index = idsSnapshot.findIndex((value) => value === id);

		if (index === -1) {
			idsSnapshot.push(id);
		} else {
			idsSnapshot.splice(index, 1);
		}

		const isAllChecked = idsSnapshot.length === employees?.total_items;
		setCheckedAll(isAllChecked);
		setCheckedEmployeesIds(idsSnapshot);
	};

	return (
		<>
			{/* TODO: Filter Modal*/}
			{/* <FilterModal
				isOpen={fIsOpen}
				data={filterCategory}
				filterData={filterData}
				setFilterData={setFilterData}
				onRequestClose={fClose}
				filterQuery={filterQuery}
				setFilterQuery={setFilterQuery}
			/> */}

			<div className='employees-step'>
				<div className='table'>
					<div className='table-controlls'>
						{userNames && (
							<Search options={userNames.items} onInputChange={(value) => setQuery(value)} />
						)}
						<button className='btn secondary' onClick={fOpen}>
							Filter
						</button>
					</div>

					<div className='table-content'>
						<header className='table-row'>
							<div className='table-cell'>
								<Checkbox
									inputProps={{ 'aria-label': 'employees-list-checkbox' }}
									checked={checkedAll}
									value={checkedAll}
									indeterminate={!!checkedEmployeesIds.length && !checkedAll}
									onChange={handleToggleCheckedAll}
								/>{' '}
								Employees ({employees?.total_items})
							</div>
							<div className='table-cell'>Department</div>
							<div className='table-cell'>Phone Number</div>
							<div className='table-cell'>Location</div>
						</header>

						{!!employees?.total_items && employees.items.length > 0 && (
							<>
								{employees.items.map((employee) => {
									return (
										<div key={employee._id} className={'table-row'}>
											<div className='table-cell'>
												<Checkbox
													inputProps={{ 'aria-label': 'employees-list-checkbox' }}
													checked={checkedEmployeesIds.includes(employee._id)}
													onChange={(e) => handleToggleCheckedEmployee(e, employee._id)}
												/>
												{employee.full_name}
											</div>
											<div className='table-cell'>{employee.department}</div>
											<div className='table-cell'>{employee.phone_number}</div>
											<div className='table-cell'>{employee.location}</div>
										</div>
									);
								})}
							</>
						)}

						{!isUsersLoading && !users?.total_items && <CommonEmptySearch />}
					</div>
				</div>

				<div className='survey-controls'>
					<button className='btn secondary' onClick={() => saveEmployees(false)}>
						save as draft
					</button>
					<button className='btn primary' type='submit' onClick={() => saveEmployees(false)}>
						send
					</button>
				</div>
			</div>
		</>
	);
};

export default EmployeesStep;
