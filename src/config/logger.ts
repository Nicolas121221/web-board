import winston, { transports } from "winston";
const { combine, timestamp, printf, colorize } = winston.format;

const cliFormat = printf(({ level, message, timestamp }) => {
    return `${timestamp} ${level}: ${message}`;
});

export const logger = winston.createLogger({
    levels: winston.config.npm.levels,
    format: combine(colorize(),timestamp(), cliFormat),
    transports: [new transports.Console()],
});
