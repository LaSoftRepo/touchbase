import { toast } from 'react-toastify';

export const _handleFailedResponse = (errors: any) => {
	if (typeof errors === 'object') {
		if (Object.keys(errors).length > 0) {
			for (const key in errors) {
				if(typeof errors[key] === 'object') {
					_handleFailedResponse(errors[key])
				} else {
					toast.error(errors[key]);
				}
			}
		}
	}

	return null;
};
