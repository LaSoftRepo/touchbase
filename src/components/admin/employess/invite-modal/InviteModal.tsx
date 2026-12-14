/* eslint-disable react-hooks/exhaustive-deps */
import { useEffect, useState } from 'react';
import { Checkbox } from '@mui/material';
import { toast } from 'react-toastify';

import { ModalProps } from 'components/common/common-modal/CommonModal';
import CommonModal from 'components/common/common-modal';
import Search from 'components/common/input/search/Search';
import CommonEmptySearch from 'components/common/common-empty-search/CommonEmptySearch';

import { IResponseItems } from 'interfaces/IResponse';
import { IEmployees } from 'interfaces/IEmployees';

import {
	useGetEmployeesQuery,
	useInviteEmpoyeesMutation,
} from 'services/common/inviteEmployeesApi';

import './style.scss';

const InviteModal = (props: ModalProps) => {
	const { data } = useGetEmployeesQuery();

	const [inviteEmpoyees] = useInviteEmpoyeesMutation();

	const [employees, setEmployees] = useState<IResponseItems<IEmployees> | undefined>();

	const [searchQuery, setQuery] = useState<string | undefined>('');
	const [checkedAll, setCheckedAll] = useState<boolean>(false);
	const [checkedIds, setCheckedIds] = useState<string[]>([]);

	useEffect(() => {
		if (data) setEmployees(data);
	}, [data]);

	useEffect(() => {
		if (searchQuery && data) {
			const items = data.items.filter(({ full_name }) =>
				full_name.toLowerCase().includes(searchQuery)
			);
			setEmployees({ items, total_items: items.length });
			return;
		}

		setEmployees(data);
	}, [searchQuery]);

	const handleToggleCheckedAll = (event: React.ChangeEvent<HTMLInputElement>) => {
		const value = event.target.checked;

		if (value && employees?.items.length) {
			const allIds = employees?.items.map(({ _id }) => _id);
			setCheckedIds(allIds);
		} else {
			setCheckedIds([]);
		}

		setCheckedAll(value);
	};

	const handleToggleCheckedEmployee = (e: React.ChangeEvent<HTMLInputElement>, id: string) => {
		const idsSnapshot = [...checkedIds];
		const index = idsSnapshot.findIndex((value) => value === id);

		if (index === -1) {
			// Add id to array

			idsSnapshot.push(id);
		} else {
			// Remove id from array
			idsSnapshot.splice(index, 1);
		}

		const isAllChecked = idsSnapshot.length === employees?.total_items;
		setCheckedAll(isAllChecked);

		setCheckedIds(idsSnapshot);
	};

	const handleInviteEmploee = async (e: React.MouseEvent<Element, MouseEvent>) => {
		await inviteEmpoyees(checkedIds);
		toast.success('Employees were added!');
		props.onRequestClose && props.onRequestClose(e);
	};

	const closeModal = (e: any) => {
		setCheckedIds([]);
		setCheckedAll(false);
		setQuery(undefined);
		props.onRequestClose && props.onRequestClose(e);
	};

	return (
		<CommonModal {...props} style={{ content: { width: 480 } }}>
			<div className='invite-content'>
				<h2 className='text-medium'>Invite employees</h2>
				{data && data.items && (
					<Search
						options={data.items.map((i) => i.full_name)}
						onInputChange={(value) => setQuery(value)}
					/>
				)}

				<div className='table'>
					<div className='table-content'>
						<header className='table-row'>
							<div className='table-cell'>Inactive employees ({employees?.total_items})</div>
							<div className='table-cell'>
								{!!employees?.total_items && (
									<Checkbox
										inputProps={{ 'aria-label': 'user-list-checkbox' }}
										checked={checkedAll}
										value={checkedAll}
										indeterminate={!!checkedIds.length && !checkedAll}
										onChange={handleToggleCheckedAll}
									/>
								)}
							</div>
						</header>

						{!!employees?.total_items && employees.items.length > 0 ? (
							<>
								{employees.items.map((employee) => (
									<div className='table-row' key={employee._id}>
										<div className='table-cell'>{employee.full_name}</div>
										<div className='table-cell'>
											<Checkbox
												inputProps={{ 'aria-label': 'user-list-checkbox' }}
												checked={checkedIds.includes(employee._id)}
												onChange={(e) => handleToggleCheckedEmployee(e, employee._id)}
											/>
										</div>
									</div>
								))}
							</>
						) : (
							<CommonEmptySearch />
						)}
					</div>
				</div>
				<div className='common-modal__action'>
					<button className='btn secondary' onClick={closeModal}>
						Cancel
					</button>
					<button
						className='btn primary'
						onClick={handleInviteEmploee}
						disabled={!checkedIds.length}>
						Invite
					</button>
				</div>
			</div>
		</CommonModal>
	);
};

export default InviteModal;
