import {
    MAKE_PAYMENT_CAMPAIGN_REQUEST,
    MAKE_PAYMENT_CAMPAIGN_SUCCESS,
    MAKE_PAYMENT_CAMPAIGN_FAIL,
    MAKE_PAYMENT_CAMPAIGN_RESET,
    CHECK_PAYMENT_STATUS_REQUEST,
    CHECK_PAYMENT_STATUS_SUCCESS,
    CHECK_PAYMENT_STATUS_FAIL,
} from '../constants';
export const makePaymentCampaignReducer = (state = { paymentData: {}, loading: false, error: '' }, action) => {
    switch (action.type) {
        case MAKE_PAYMENT_CAMPAIGN_REQUEST:
            return {
                ...state,
                loading: true,
                paymentData: {}, // Initialize paymentData
                error: ''
            };
        case MAKE_PAYMENT_CAMPAIGN_SUCCESS:
        {
            // Normalize payload: some APIs wrap the payment object in `data` or `result`
            const raw = action.payload || {};
            const newPayload = raw && raw.data && typeof raw.data === 'object' && ('status' in raw.data) ? raw.data
                : raw && raw.result && typeof raw.result === 'object' && ('status' in raw.result) ? raw.result
                : raw;

            const newStatus = (newPayload.status || '').toString().toUpperCase();
            const oldStatus = (state.paymentData && state.paymentData.status) ? state.paymentData.status.toString().toUpperCase() : null;
            const newUpdated = newPayload.updated_at || newPayload.updated || newPayload.last_updated || newPayload.timestamp || null;
            const oldUpdated = state.paymentData && (state.paymentData.updated_at || state.paymentData.updated || state.paymentData.last_updated || state.paymentData.timestamp || null);

            // If we already have a final status (COMPLETED/FAILED), do not overwrite with a non-final status
            const finalStates = ['COMPLETED', 'FAILED'];
            if (oldStatus && finalStates.includes(oldStatus) && !finalStates.includes(newStatus)) {
                return {
                    ...state,
                    loading: false,
                    error: '',
                    paymentSuccess: true
                };
            }

            // If timestamps exist, only update when new is newer
            if (newUpdated && oldUpdated) {
                try {
                    const newTime = new Date(newUpdated).getTime();
                    const oldTime = new Date(oldUpdated).getTime();
                    if (!isNaN(newTime) && !isNaN(oldTime) && newTime < oldTime) {
                        return {
                            ...state,
                            loading: false,
                            error: '',
                            paymentSuccess: true
                        };
                    }
                } catch (e) {
                    // ignore parse errors and fallthrough to update
                }
            }

            return {
                ...state,
                loading: false,
                paymentData: newPayload,
                error: '',
                paymentSuccess: true
            };
        }
        case MAKE_PAYMENT_CAMPAIGN_FAIL:
            return {
                ...state,
                loading: false,
                error: action.payload
            };
        case MAKE_PAYMENT_CAMPAIGN_RESET:
            return {
                ...state,
                loading: false,
                paymentData: {}, // Reset paymentData
                error: ''
            };

        // Payment status polling actions
        case CHECK_PAYMENT_STATUS_REQUEST:
            return {
                ...state,
                checkingStatus: true,
                checkingError: ''
            };
        case CHECK_PAYMENT_STATUS_SUCCESS: {
            // Normalize payload similarly to make sure `status` is at top-level
            const raw = action.payload || {};
            const payload = raw && raw.data && typeof raw.data === 'object' && ('status' in raw.data) ? raw.data
                : raw && raw.result && typeof raw.result === 'object' && ('status' in raw.result) ? raw.result
                : raw;

            // Merge to preserve any fields already present, but allow status/timestamps to overwrite
            return {
                ...state,
                checkingStatus: false,
                checkingError: '',
                paymentData: { ...(state.paymentData || {}), ...(payload || {}) }
            };
        }
        case CHECK_PAYMENT_STATUS_FAIL:
            return {
                ...state,
                checkingStatus: false,
                checkingError: action.payload
            };

        default:
            return state;
    }
};
