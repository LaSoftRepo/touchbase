import { useState } from 'react';
import { toast } from 'react-toastify';
import clsx from 'clsx';

import InviteModal from './invite-modal';
import Search from 'components/common/input/search/Search';
import SelectDropdown from 'components/common/input/select/Select';
import CommonEmptySearch from 'components/common/common-empty-search/CommonEmptySearch';

import { useToggle } from 'hooks/useToggleHook';
import {
	useGetUserNamesQuery,
	useGetUsersQuery,
	useSetRoleMutation,
} from 'services/common/usersApi';
import { ADMIN, ROLE_OPTIONS, USER_ACTIVE, USER_INACTIVE } from 'constants/index';
import { SelectChangeEvent } from '@mui/material';

import FilterModal from '../../common/filter-modal/filterModal';

import { IUser } from 'interfaces/IUser';

import { ReactComponent as SyncIcon } from 'assets/images/icons/sync.svg';
import { ReactComponent as ChangeStatusIcon } from 'assets/images/icons/status.svg';
import { ReactComponent as CrownIcon } from 'assets/images/icons/crown.svg';
import { ReactComponent as ClearIcon } from 'assets/images/icons/clear.svg';
import { ReactComponent as ClearCircleIcon } from 'assets/images/icons/clear-circle.svg';

import './style.scss';
import { useGetEmployeeFilterQuery } from 'services/common/filterEmployeesApi';
import { IEmployeeFilter } from 'interfaces/IEmployeeFilter';
import { IFEmployee } from 'interfaces/IFilters';
import { handleClearFilter } from 'components/common/filter-modal/filterHandler';

interface EmployeesProps {
	profile?: IUser;
}

const Employess = ({ profile }: EmployeesProps) => {
	const [searchQuery, setQuery] = useState<string | undefined>();
	const [filterQuery, setFilterQuery] = useState<object | any | undefined>({});
	// TODO Searching const [searchSelect, setSearchSelect] = useState<string | undefined>();
	const { data: filterCategory } = useGetEmployeeFilterQuery<any>();
	const [filterData, setFilterData] = useState<
		IEmployeeFilter<IFEmployee> | object | string | undefined
	>();
	const [checkedIds, setCheckedIds] = useState<object[]>([]);
	const { isOpen, open, close } = useToggle();
	const { isOpen: fIsOpen, open: fOpen, close: fClose } = useToggle();
	const { data: userNames } = useGetUserNamesQuery({});
	const { data: users, isLoading } = useGetUsersQuery({ search: searchQuery, ...filterQuery });
	const [setRole] = useSetRoleMutation();

	const handleToggleRole = async (event: SelectChangeEvent<string>, user_id: string) => {
		await setRole({ user_id, role: event.target.value });
		// TODO add text
		toast.success('User role was updated!');
	};

	return (
		<>
			<InviteModal isOpen={isOpen} onRequestClose={close} />
			<FilterModal
				isOpen={fIsOpen}
				data={filterCategory}
				filterData={filterData}
				setFilterData={setFilterData}
				onRequestClose={fClose}
				filterQuery={filterQuery}
				setFilterQuery={setFilterQuery}
				checkedIds={checkedIds}
				setCheckedIds={setCheckedIds}
			/>
			<div className='common-page-container employess-page'>
				<div className='common-page-container__header'>
					<h1>Employees Management</h1>
				</div>

				<div className='table'>
					<div className='table-controlls'>
						{userNames && (
							<Search options={userNames.items} onInputChange={(value) => setQuery(value)} />
						)}
						<button className='btn secondary' onClick={fOpen}>
							Filter
						</button>
						<button className='btn secondary invite-inactive' onClick={open}>
							invite inactive employees
						</button>
					</div>
					{!!filterQuery && Object.values(filterQuery).some((it: any) => it?.length > 0) && (
						<div className='table-filters'>
							{Object.keys(filterQuery).map((filterKey, i) => (
								<div
									className='table-cat'
									style={{
										display: filterQuery[filterKey]?.length > 0 ? 'flex' : 'none',
									}}
									key={i}>
									<div className='table-cat-title'>{filterKey}</div>
									{filterQuery[filterKey as keyof typeof filterQuery]?.map(
										(item: any, i: number) => (
											<div className='table-cat-list' key={i}>
												<div className='table-cat-list-name'>{item}</div>
												<ClearIcon
													className='table-clear'
													onClick={(e) =>
														handleClearFilter(
															e,
															item,
															filterKey,
															'single',
															{},
															checkedIds,
															setCheckedIds,
															setFilterQuery
														)
													}
												/>
											</div>
										)
									)}
									<ClearCircleIcon
										className='table-clear'
										onClick={(e) =>
											handleClearFilter(
												e,
												'0',
												filterKey,
												'category',
												filterCategory,
												checkedIds,
												setCheckedIds,
												setFilterQuery
											)
										}
										style={{ backgroundColor: 'white' }}
									/>
								</div>
							))}
							<div
								className='table-filters-clear'
								onClick={(e) =>
									handleClearFilter(
										e,
										'',
										'',
										'all',
										filterCategory,
										checkedIds,
										setCheckedIds,
										setFilterQuery
									)
								}>
								Clear All
							</div>
						</div>
					)}
					<div className='table-content'>
						<header className='table-row'>
							<div className='table-cell'>Employees ({users?.total_items})</div>
							<div className='table-cell'>Role</div>
							<div className='table-cell'>Email</div>
							<div className='table-cell'>Department</div>
							<div className='table-cell'>Phone Number</div>
							<div className='table-cell'>Location</div>
							<div className='table-cell status-header'>
								Status
								<ChangeStatusIcon />
							</div>
							<div className='table-cell'></div>
						</header>

						{!!users?.total_items && users.items.length > 0 && (
							<>
								{users.items.map((user) => {
									const isMe = profile?._id === user._id;
									return (
										<div key={user._id} className={clsx('table-row', { 'text-medium': isMe })}>
											<div className='table-cell'>
												{isMe && <CrownIcon className='crown-icon' />}
												{user.full_name}
											</div>
											<div className='table-cell'>
												{!isMe && profile?.role === ADMIN ? (
													<SelectDropdown
														options={ROLE_OPTIONS}
														value={user.role}
														onChange={(e: SelectChangeEvent<string>) =>
															handleToggleRole(e, user._id)
														}
													/>
												) : (
													<>{user.role}</>
												)}
											</div>
											<div className='table-cell one-line-cut'>{user.email}</div>
											<div className='table-cell'>{user.department}</div>
											<div className='table-cell'>{user.phone_number}</div>
											<div className='table-cell'>{user.location}</div>
											<div className='table-cell'>
												<span
													className={clsx('table-body status', {
														active: user.status === USER_ACTIVE,
														inactive: user.status === USER_INACTIVE,
													})}>
													{user.status}
												</span>
											</div>
											<div className='table-cell'>
												<SyncIcon />
											</div>
										</div>
									);
								})}
							</>
						)}

						{!isLoading && !users?.total_items && (
							<div className='table-empty'>
								<CommonEmptySearch />
							</div>
						)}
					</div>
				</div>
			</div>
		</>
	);
};

export default Employess;
