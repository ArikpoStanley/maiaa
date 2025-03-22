import {
  CanActivate,
  ExecutionContext,
  Injectable,
  UnauthorizedException,
} from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { IDMSService } from '../modules/idms/idms.service';

@Injectable()
export class AuthGuard implements CanActivate {
  constructor(
    private readonly reflector: Reflector,
    private idmsService: IDMSService,
  ) {}

  async canActivate(context: ExecutionContext): Promise<boolean> {
    const request = context.switchToHttp().getRequest();

    const isPublic = this.reflector.get('isPublic', context.getHandler());
    if (isPublic) {
      return true;
    }

    const accessToken = request.headers['authorization'];
    if (!accessToken) {
      return false;
    }
    try {
      const isTokenValid = await this.idmsService.verifyToken(accessToken);
      return isTokenValid;
    } catch (e) {
      throw new UnauthorizedException(e);
    }
  }
}
