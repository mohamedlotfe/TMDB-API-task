import { Test, TestingModule } from '@nestjs/testing';
import { getRepositoryToken } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { MovieService } from './movie.service';
import { Movie } from './entities/movie.entity';
import { Rating } from './entities/rating.entity';
import { UserService } from '../user/user.service';

describe('MovieService', () => {
  let service: MovieService;
  let movieRepo: Repository<Movie>;
  let ratingRepo: Repository<Rating>;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        MovieService,
        { provide: getRepositoryToken(Movie), useValue: {} },
        { provide: getRepositoryToken(Rating), useValue: {} },
        { provide: UserService, useValue: {} },
      ],
    }).compile();

    service = module.get<MovieService>(MovieService);
    movieRepo = module.get(getRepositoryToken(Movie));
    ratingRepo = module.get(getRepositoryToken(Rating));
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
