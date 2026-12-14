/* eslint-disable react-hooks/exhaustive-deps */
import { useMemo } from 'react';
import debounce from 'lodash.debounce';

export const UseDebounce = (callback: (...args: any) => any, delay: number = 3000) => {
	return useMemo(() => debounce(callback, delay), []);
};
