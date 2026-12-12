import React, { useState } from 'react';
import clsx from 'clsx';
import { FieldError, UseFormRegister } from 'react-hook-form';

import { ReactComponent as CloseEye } from '../../../assets/images/icons/close-eye.svg';
import { ReactComponent as OpenEye } from '../../../assets/images/icons/open-eye.svg';

import './style.scss';

type InputProps = {
	label?: string;
	name: string;
	type?: string;
	className?: string;
	placeholder?: string;
	register: UseFormRegister<any>;
	errors?: FieldError | undefined;
	symbolLength?: {
		watch: any;
		maxLength: number;
	};
	readOnly?: boolean;
	disabled?: boolean;
	required?: boolean;
	autoFocus?: boolean;
	onMouseDown?: () => void;
	onBlur?: () => void;
};

const CommonInput = (props: InputProps) => {
	const {
		label,
		name,
		type,
		className,
		placeholder,
		register,
		errors,
		symbolLength,
		disabled,
		readOnly,
		required,
		autoFocus,
		onMouseDown,
		onBlur,
	} = props;

	const [visiblePassword, toggleVisiblePassword] = useState<boolean>(false);

	const _getType = (type?: string) => {
		if (type === 'password' && visiblePassword) {
			return 'text';
		}
		return type;
	};

	return (
		<div className='common-input' onMouseDown={onMouseDown} onBlur={onBlur}>
			<label className={clsx('common-input__label', { disabled })} htmlFor={name}>
				{label || ''}
				{required && <span className='require-icon'>*</span>}
			</label>
			<div className='common-input__wrapper'>
				<input
					autoComplete='off'
					type={_getType(type)}
					className={clsx('default-input', { error: errors, [`${className}`]: !!className })}
					{...register(name)}
					placeholder={placeholder}
					disabled={disabled}
					readOnly={readOnly}
					autoFocus={autoFocus}
				/>
				{type === 'password' && visiblePassword && (
					<OpenEye className='psw-icon' onClick={() => toggleVisiblePassword(false)} />
				)}
				{type === 'password' && !visiblePassword && (
					<CloseEye className='psw-icon' onClick={() => toggleVisiblePassword(true)} />
				)}
			</div>
			{errors?.message && (
				<div className='common-input__errors'>
					<span className='error-item'>{errors?.message}</span>
				</div>
			)}

			{symbolLength && (
				<span className='common-input__symbols-length'>
					{symbolLength?.watch(name)?.length || 0}/{symbolLength.maxLength}
				</span>
			)}
		</div>
	);
};

export default CommonInput;
