#!/usr/bin/ env node

import {Command} from 'commander'

const program = new Command();
program.name('pomoshell').description('A CLI Pomodoro tool').version('1.0.0')

program.description('Start a New Session').
        option('-w | --work_duration',
            'Duration of current session',
            '25',
            )
        .option('-b | --break <break_duration>', 'Duration of a break session', '5' )
        .action(async function () {
            const options = this.opts();
            console.log(options);
        })
program.parse()
