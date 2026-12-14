import React from 'react';

export const handleClearFilter = (
	e: React.MouseEvent<SVGSVGElement, MouseEvent> | React.MouseEvent<HTMLDivElement, MouseEvent>,
	id: string,
	key: string | number,
	type: string,
	filterCategory: object,
	checkedIds: object[],
	setCheckedIds: (arg: object[]) => void,
	setFilterQuery: (arg: object) => void
) => {
	const idsSnapshot: any = checkedIds.find((it: object) => Object.keys(it)?.find((k) => k === key));
	const otherSnap: any = checkedIds.filter((it: object) => Object.keys(it)?.find((k) => k !== key));
	const valueSnapshot = key && idsSnapshot[key];
	let resultSnapShot = [];
	if (type === 'single') {
		resultSnapShot = [...otherSnap, { [key]: valueSnapshot.filter((it: string) => it !== id) }];
	} else if (type === 'category') {
		resultSnapShot = [...otherSnap, { [key]: valueSnapshot.filter((it: string) => it === id) }];
	} else {
		resultSnapShot = Object.keys(filterCategory)?.map((key) => {
			return { [key]: [] };
		});
	}

	setCheckedIds(resultSnapShot);
	let newData = {};
	for (let i = 0; i < resultSnapShot.length; i++) {
		const key: string[] | any = Object.keys(resultSnapShot[i]);
		const value: any = Object.values(resultSnapShot[i])[0];
		newData = {
			...newData,
			[key]: value,
		};
	}
	setFilterQuery(newData);
};

export const handleFilterData = async (
	e: React.MouseEvent<Element, MouseEvent>,
	checkedIds: object | any | undefined,
	setFilterQuery: React.Dispatch<React.SetStateAction<object | undefined>>,
	closeModal: (arg: React.MouseEvent<Element, MouseEvent>) => void
) => {
	let newData = {};
	for (let i = 0; i < checkedIds.length; i++) {
		const key: string[] | any = Object.keys(checkedIds[i]);
		const value: any = Object.values(checkedIds[i])[0];
		newData = {
			...newData,
			[key]: value,
		};
	}
	setFilterQuery(newData);
	closeModal(e);
};
