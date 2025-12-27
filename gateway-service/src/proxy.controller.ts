import { Controller, All, Req, Res } from '@nestjs/common';
import { HttpService } from '@nestjs/axios';
import type { Request, Response } from 'express';

import { firstValueFrom } from 'rxjs';

@Controller('core')
export class ProxyController {
    private readonly CORE_SERVICE_URL = 'http://localhost:8080';

    constructor(private readonly httpService: HttpService) { }

    @All('*')
    async proxy(@Req() req: Request, @Res() res: Response) {
        const path = req.url.replace('/core', '');
        const url = `${this.CORE_SERVICE_URL}${path}`;

        try {
            const response = await firstValueFrom(
                this.httpService.request({
                    method: req.method,
                    url: url,
                    data: req.body,
                    headers: { ...req.headers, host: new URL(this.CORE_SERVICE_URL).host },
                }),
            );

            res.status(response.status).send(response.data);
        } catch (error) {
            if (error.response) {
                res.status(error.response.status).send(error.response.data);
            } else {
                res.status(500).send({ message: 'Internal Gateway Error', error: error.message });
            }
        }
    }
}
