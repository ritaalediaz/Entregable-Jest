import { Test, TestingModule } from '@nestjs/testing';
import { NotebooksService } from './notebooks.service';
import { getRepositoryToken } from '@nestjs/typeorm';
import { Notebook } from './entities/notebook.entity';

const mockNotebookRepo = {
  find: jest.fn(),
  create: jest.fn(),
  save: jest.fn(),
};

describe('NotebooksService', () => {
  let service: NotebooksService;
  let repo: typeof mockNotebookRepo;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        NotebooksService,
        {
          provide: getRepositoryToken(Notebook),
          useValue: mockNotebookRepo,
        },
      ],
    }).compile();

    service = module.get<NotebooksService>(NotebooksService);
    repo = module.get(getRepositoryToken(Notebook));
    jest.clearAllMocks();
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  describe('findAll', () => {
    it('debería retornar todos los notebooks', async () => {
      const notebooks = [
        { id: 1, marca: 'A', descripcion: 'a' },
        { id: 2, marca: 'B', descripcion: 'b' },
      ];
      repo.find.mockResolvedValueOnce(notebooks);
      const result = await service.findAll();
      expect(result).toEqual(notebooks);
      expect(repo.find).toHaveBeenCalled();
    });
  });

  describe('create', () => {
    it('debería crear y guardar un notebook', async () => {
  const dto = { marca: 'Nuevo', descripcion: 'Contenido' };
  const notebook = { id: 1, ...dto };
  repo.create.mockReturnValueOnce(dto);
  repo.save.mockResolvedValueOnce(notebook);
  const result = await service.create(dto);
  expect(result).toEqual(notebook);
  expect(repo.create).toHaveBeenCalledWith(dto);
  expect(repo.save).toHaveBeenCalledWith(dto);
    });
  });
});