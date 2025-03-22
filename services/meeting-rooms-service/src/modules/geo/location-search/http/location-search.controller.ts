import {
  BadRequestException,
  Controller,
  Get,
  Query,
  UsePipes,
} from '@nestjs/common';
import { LocationSearchService } from '../location-search.service';
import { Public } from '../../../../auth/public.decorator';
import { ZodValidationPipe } from '../../../../pipes/zod-validation.pipe';
import { LocationSearchSchema } from './dto/location-search.request.dto';

@Controller('/api/v1/locations')
export class LocationSearchController {
  constructor(private locationSearchService: LocationSearchService) {}

  @Get('')
  @Public()
  searchByCityOrNeighborhoodName(@Query('search') search: string) {
    const validationPipe = new ZodValidationPipe<{ search: string }>(
      LocationSearchSchema,
    );
    const parsedSearch = validationPipe.transform({ search });
    return this.locationSearchService.searchByCityOrNeighborhoodName(
      parsedSearch.search,
    );
  }
}
