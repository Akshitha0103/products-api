import { Controller, Get, Post, Patch, Delete, Param, Body } from '@nestjs/common';
import { CategoriesService } from './categories.service.js';
import { CreateCategoryDto } from './dto/create-category.dto.js';
import { UpdateCategoryDto } from './dto/update-category.dto.js';
import { retry } from 'rxjs';
import { Authguard } from '../auth/guards/auth.guard.js';
import { Rolesguard } from '../auth/guards/roles.guard.js';
import { Roles } from '../auth/decorators/roles.decorator.js';
import { UseGuards } from '@nestjs/common';

@Controller('categories')
export class CategoriesController {
    constructor(
        private readonly categoriesService:CategoriesService
    ){}

    @Post()
    @UseGuards(Authguard, Rolesguard)
    @Roles('ADMIN')
    create(@Body() dto:CreateCategoryDto){
        return this.categoriesService.create(dto);
    }

    @Get()
    findAll(){
        return this.categoriesService.findAll();
    }

    @Get(':id')
    findOne(@Param('id') id:string){
        return this.categoriesService.findOne(id);
    }

    @Patch(':id')
    @UseGuards(Authguard, Rolesguard)
    @Roles('ADMIN')
    update(@Param('id') id:string, @Body() dto:UpdateCategoryDto){
        return this.categoriesService.update(id, dto);
    }

    @Delete(':id')
    @UseGuards(Authguard, Rolesguard)
    @Roles('ADMIN')
    remove(@Param('id') id:string){
        return this.categoriesService.remove(id);
    }
}
