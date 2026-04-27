import { config } from 'dotenv';
import { EnvironmentPlugin } from 'webpack';
config();

module.exports = {
    plugins: [
        new EnvironmentPlugin({
            API_BASE_URL: 'https://api.arifin.live/api',
            FILE_BASE_URL: 'https://file.arifin.live/',
        })
    ]
}