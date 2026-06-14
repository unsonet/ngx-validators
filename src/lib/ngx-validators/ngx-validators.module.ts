import { NgModule } from '@angular/core';
import { NgxArrayValidatorsModule } from './ngx-array-validators.module';
import { NgxObjectValidatorsModule } from './ngx-object-validators.module';
import { NgxStringValidatorsModule } from './ngx-string-validators.module';
import { NgxCommonValidatorsModule } from './ngx-common-validators.module';
import { NgxDateValidatorsModule } from './ngx-date-validators.module';
//import { NgxMathValidatorsModule } from './validators/math/index';
//import { NgxBooleanValidatorsModule } from './validators/boolean/index';

@NgModule({
  exports: [
    NgxArrayValidatorsModule,
    NgxStringValidatorsModule,
    NgxObjectValidatorsModule,
    NgxDateValidatorsModule,
    NgxCommonValidatorsModule,

    //NgxMathValidatorsModule,
    //NgxBooleanValidatorsModule,
  ],
})
export class NgxValidatorsModule {}

export * from  './ngx-array-validators.module';
export * from  './ngx-object-validators.module';
export * from  './ngx-string-validators.module';
//export * from './validators/math/index';
//export * from './validators/boolean/index';
export * from  './ngx-common-validators.module';
export * from './ngx-date-validators.module';
