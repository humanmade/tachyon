import { test, expect } from '@jest/globals';

import { shouldUsePassthroughSigner } from '../src/lib';

test( 'Unsigned pass-through is kept when S3_SIGN_REQUESTS is off', () => {
	expect( shouldUsePassthroughSigner( {}, false ) ).toBe( true );
} );

test( 'Requests are signed with the function role when S3_SIGN_REQUESTS is on', () => {
	expect( shouldUsePassthroughSigner( {}, true ) ).toBe( false );
} );

test( 'Presigned URLs keep using the caller signature', () => {
	expect( shouldUsePassthroughSigner( { 'X-Amz-Algorithm': 'AWS4-HMAC-SHA256' }, true ) ).toBe( true );
	expect( shouldUsePassthroughSigner( { 'X-Amz-Algorithm': 'AWS4-HMAC-SHA256' }, false ) ).toBe( true );
} );
