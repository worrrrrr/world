import { defineConfig, bindings } from 'cf/config';

export default defineConfig({
	worker: {
		name: 'world',
		compatibilityDate: '2026-12-15',
		env: {
			DB: bindings.d1(),
			ORIGIN: bindings.secret(),
			BETTER_AUTH_SECRET: bindings.secret()
		}
	}
});
