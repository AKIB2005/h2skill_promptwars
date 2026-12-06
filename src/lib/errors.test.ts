import {describe,it,expect} from 'vitest';
import {providerFailure} from '../../server/errors';
describe('safe provider failures',()=>{it('classifies timeout, quota, availability and invalid JSON',()=>{expect(providerFailure({},true).status).toBe(504);expect(providerFailure({status:429},false).status).toBe(429);expect(providerFailure({status:503},false).status).toBe(503);expect(providerFailure(new SyntaxError('private content'),false)).toEqual({status:502,error:'The AI service returned an invalid assessment. Use the local check or try later.'})})});
