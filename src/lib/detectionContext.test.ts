import {describe,it,expect} from 'vitest';
import {localAnalysis} from './detection';
describe('contextual verdicts',()=>{
 it('does not treat a do-not-share OTP notification as a credential request',()=>{const r=localAnalysis('Your OTP is 123456. Never share it with anyone.');expect(r.risk).toBe('low');expect(r.evidence.some(e=>e.indicator==='Credential or code request')).toBe(false)});
 it('does not allow benign notification language to override a strong request',()=>{const r=localAnalysis('Payment received. Share your OTP immediately or your account will be blocked.');expect(r.risk).toBe('high')});
 it('abstains without enough context',()=>expect(localAnalysis('Please call me about your account.').risk).toBe('inconclusive'));
});
