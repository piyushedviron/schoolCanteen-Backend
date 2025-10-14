import { CanActivate, ExecutionContext, Injectable, UnauthorizedException } from "@nestjs/common";
import { JwtService } from "@nestjs/jwt";
import { CanteenService } from "./canteen.service";
import { GqlExecutionContext } from "@nestjs/graphql";




@Injectable()
export class CanteenGuard implements CanActivate {
    constructor(
        private jwtService: JwtService,
        private readonly canteenService: CanteenService
    ) { }

    async canActivate(context: ExecutionContext): Promise<boolean> {
        try {
            const req = context.switchToHttp().getRequest() ||
                        GqlExecutionContext.create(context).getContext().req;
    
            const extractTokenFromRequest = (req: any): string | null => {
                const authorizationHeader = req.headers?.Authorization;
                return authorizationHeader.startsWith('Bearer ') ? authorizationHeader.split(' ')[1] : null;
            }
    
            const validateToken = async (token: string): Promise < any|null > =>  {
                try {
                    return await this.canteenService.validateCanteen(token)
                } catch (error) {
                    return null;
                }
            }
    
            const token = extractTokenFromRequest(req);
    
            if(!token){
            return false;
            }
    
            const verifiedCanteen = await validateToken(token);
    
            if(!verifiedCanteen){
                return false;
            }
    
            req.canteen = verifiedCanteen
            return true;
        } catch (error) {
            console.log('error.message', error.message)
            throw new  UnauthorizedException('Not valid token')
        }
    }
}