import { Test, TestingModule } from '@nestjs/testing';
import { NotebooksController } from './notebooks.controller';
import { NotebooksService } from './notebooks.service';

describe('NotebooksController', () => {
  let controller: NotebooksController;
  let service: NotebooksService;

  const mockNotebooksService = {
    findAll: jest.fn(),
    create: jest.fn(),
  };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [NotebooksController],
      providers: [
        {
          provide: NotebooksService,
          useValue: mockNotebooksService,
        },
      ],
    }).compile();

    controller = module.get<NotebooksController>(NotebooksController);
    service = module.get<NotebooksService>(NotebooksService);
    jest.clearAllMocks();
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });

  describe('findAll', () => {
    it('debería retornar un array de notebooks', async () => {
      const notebooks = [
        { id: 1, marca: 'Marca 1', descripcion: 'Falla 1' },
        { id: 2, marca: 'Marca 2', descripcion: 'Falla 2' },
      ];
      mockNotebooksService.findAll.mockResolvedValueOnce(notebooks);
      const result = await controller.findAll();
      expect(result).toEqual(notebooks);
      expect(service.findAll).toHaveBeenCalled();
    });

    it('debería lanzar una excepción si ocurre un error', async () => {
      mockNotebooksService.findAll.mockRejectedValueOnce(new Error('fail'));
  await expect(controller.findAll()).rejects.toThrow('Error devolviendo notebooks');
    });
  });

  describe('create', () => {
      it('debería crear y retornar una notebook', async () => {
      const dto = { marca: 'Nueva notebook', descripcion: 'Contenido' };
      const notebook = { id: 1, ...dto };
      mockNotebooksService.create.mockResolvedValueOnce(notebook);
      const result = await controller.create(dto);
      expect(result).toEqual(notebook);
      expect(service.create).toHaveBeenCalledWith(dto);
    });

    it('debería lanzar una excepción si ocurre un error', async () => {
      mockNotebooksService.create.mockRejectedValueOnce(new Error('fail'));
      await expect(controller.create({ marca: 'a', descripcion: 'b' })).rejects.toThrow('Error creando notebook');
    });
  });
});
