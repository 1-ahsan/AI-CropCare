
const { test } = require('node:test');
const assert = require('node:assert/strict');
const { spawn } = require('node:child_process');

test('application health endpoint works', async () => {
    const port = 3101;

    const server = spawn('node', ['server.js'], {
        env: {
            ...process.env,
            PORT: String(port),
            APP_VERSION: '1.0.0'
        },
        stdio: 'ignore'
    });

    try {
        let response;

        // Wait for the server to start
        for (let i = 0; i < 30; i++) {
            try {
                response = await fetch(`http://localhost:${port}/health`);
                break;
            } catch {
                await new Promise(resolve => setTimeout(resolve, 300));
            }
        }

        assert.ok(response, 'Server did not start');
        assert.equal(response.status, 200);

        const data = await response.json();

        assert.equal(data.status, 'healthy');
        assert.equal(data.version, '1.0.0');
    } finally {
        server.kill();
    }
});
