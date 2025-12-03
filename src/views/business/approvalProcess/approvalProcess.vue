<template>
  <div id="page_1" class="page_1">
    <normal-component id="normal_1" ref="normal_1" class="normal_1">
      <flex-component id="flex_1" ref="flex_1" class="flex_1">
        <text-component
          id="text_26"
          ref="text_26"
          class="text_26"
          text="审批流程管理"
        />
        <flex-component id="flex_2" ref="flex_2" class="flex_2">
          <input-component
            ref="input_1"
            id="input_1"
            class="input_1"
            placeholder="请输入申请人/申请编号搜索"
            v-model="modelOption.input_1"
          />
          <button-component
            id="button_1"
            ref="button_1"
            class="button_1"
            buttonText="新增申请"
          />
        </flex-component>
      </flex-component>
      <flex-component id="flex_3" ref="flex_3" class="flex_3">
        <flex-component id="flex_4" ref="flex_4" class="flex_4">
          <normal-component id="normal_2" ref="normal_2" class="normal_2">
            <text-component
              id="text_2"
              ref="text_2"
              class="text_2"
              text="待办审批数"
            />
            <text-component id="text_3" ref="text_3" class="text_3" text="23" />
          </normal-component>
          <image-component
            id="image_1"
            ref="image_1"
            class="image_1"
            fit=""
            src="8293837581582374.png"
          />
        </flex-component>
        <flex-component id="flex_5" ref="flex_5" class="flex_5">
          <normal-component id="normal_3" ref="normal_3" class="normal_3">
            <text-component
              id="text_4"
              ref="text_4"
              class="text_4"
              text="今日完成数"
            />
            <text-component id="text_5" ref="text_5" class="text_5" text="12" />
          </normal-component>
          <image-component
            id="image_2"
            ref="image_2"
            class="image_2"
            fit=""
            src="8293837839532070.png"
          />
        </flex-component>
        <flex-component id="flex_6" ref="flex_6" class="flex_6">
          <normal-component id="normal_4" ref="normal_4" class="normal_4">
            <text-component
              id="text_6"
              ref="text_6"
              class="text_6"
              text="超期预警数"
            />
            <text-component id="text_7" ref="text_7" class="text_7" text="5" />
          </normal-component>
          <image-component
            id="image_3"
            ref="image_3"
            class="image_3"
            fit=""
            src="8293837581582374.png"
          />
        </flex-component>
        <flex-component id="flex_7" ref="flex_7" class="flex_7">
          <normal-component id="normal_5" ref="normal_5" class="normal_5">
            <text-component
              id="text_8"
              ref="text_8"
              class="text_8"
              text="本月通过率"
            />
            <text-component
              id="text_9"
              ref="text_9"
              class="text_9"
              text="89.5%"
            />
          </normal-component>
          <image-component
            id="image_4"
            ref="image_4"
            class="image_4"
            fit=""
            src="8293837839532070.png"
          />
        </flex-component>
      </flex-component>
      <div id="search_1" class="search_1 search-render-box">
        <div class="search-item search-item-default">
          <span class="search-label" style="width: 80px"> 快速筛选 </span>
          <radio-component
            ref="radio_1"
            id="radio_1"
            class="radio_1"
            style="width: 350px"
            v-model="modelOption.radio_1"
            :optionItem="radio1OptionItemsList"
          />
        </div>
        <div class="search-item search-item-default">
          <span class="search-label" style="width: 80px"> 申请类型 </span>
          <select-component
            ref="select_1"
            id="select_1"
            class="select_1"
            style="width: 200px"
            placeholder="请选择申请类型"
            :compReadonly="false"
            v-model="modelOption.select_1"
            :optionItem="select1OptionItemsList"
          />
        </div>
        <div class="search-item search-item-default">
          <span class="search-label" style="width: 80px"> 审批状态 </span>
          <select-component
            ref="select_2"
            id="select_2"
            class="select_2"
            style="width: 200px"
            placeholder="请选择审批状态"
            :compReadonly="false"
            v-model="modelOption.select_2"
            :optionItem="select2OptionItemsList"
          />
        </div>
        <div class="search-item search-item-default">
          <span class="search-label" style="width: 80px"> 日期范围 </span>
          <date-range-picker-component
            ref="date_range_picker_1"
            id="date_range_picker_1"
            class="date_range_picker_1"
            style="width: 250px"
            :editable="true"
            v-model:value="modelOption.date_range_picker_1"
          />
        </div>
        <div class="search-button-box default">
          <button-component
            compSize="default"
            type="primary"
            icon="Search"
            buttonText="查询"
          />
          <button-component
            :plain="true"
            compSize="default"
            type="default"
            icon="Refresh"
            buttonText="重置"
          />
        </div>
      </div>
      <card-component
        id="card_1"
        class="card_1"
        shadow="always"
        title="审批列表"
        headerColor="#000"
        :headerShow="true"
      >
        <normal-component id="normal_6" ref="normal_6" class="normal_6">
          <!-- 高级表格 -->
          <div id="table_1" class="table_1 table-render-box">
            <el-table
              class="custom-table-default"
              highlight-current-row
              :data="table1List"
              :tooltip-options="{
                'popper-class':
                  'custom-table-tool-tips-default table-tool-tips',
              }"
              :style="{ '--lineHeight': '23px' }"
              @select="table1Select"
              @select-all="table1SelectAll"
              :stripe="true"
              :border="true"
              max-height="410"
            >
              <!-- 表格列 -->
              <el-table-column
                prop="applyNo"
                label="申请编号"
                width=""
                minWidth="150px"
                align="center"
                :fixed="false"
                :show-overflow-tooltip="true"
              >
              </el-table-column>
              <el-table-column
                prop="applyType"
                label="申请类型"
                width=""
                minWidth="100px"
                align="center"
                :fixed="false"
                :show-overflow-tooltip="true"
              >
                <template #default="scope">
                  <component
                    :is="$tableUtils.setTableColumnCompName('tagText')"
                    :style="$tableUtils.setConfigureComponentStyle('center')"
                    :configObject="table1CustomData.applyType.configData"
                    :filterArray="table1CustomData.applyType.filterData"
                    :columnValue="scope.row.applyType"
                  />
                </template>
              </el-table-column>
              <el-table-column
                prop="applicant"
                label="申请人"
                width=""
                minWidth="100px"
                align="center"
                :fixed="false"
                :show-overflow-tooltip="true"
              >
              </el-table-column>
              <el-table-column
                prop="village"
                label="所属村组"
                width=""
                minWidth="150px"
                align="center"
                :fixed="false"
                :show-overflow-tooltip="true"
              >
              </el-table-column>
              <el-table-column
                prop="area"
                label="申请面积(㎡)"
                width=""
                minWidth="120px"
                align="center"
                :fixed="false"
                :show-overflow-tooltip="true"
              >
              </el-table-column>
              <el-table-column
                prop="currentStep"
                label="当前环节"
                width=""
                minWidth="120px"
                align="center"
                :fixed="false"
                :show-overflow-tooltip="true"
              >
              </el-table-column>
              <el-table-column
                prop="status"
                label="审批状态"
                width=""
                minWidth="120px"
                align="center"
                :fixed="false"
                :show-overflow-tooltip="true"
              >
                <template #default="scope">
                  <component
                    :is="$tableUtils.setTableColumnCompName('tagText')"
                    :style="$tableUtils.setConfigureComponentStyle('center')"
                    :configObject="table1CustomData.status.configData"
                    :filterArray="table1CustomData.status.filterData"
                    :columnValue="scope.row.status"
                  />
                </template>
              </el-table-column>
              <el-table-column
                prop="submitTime"
                label="提交时间"
                width=""
                minWidth="160px"
                align="center"
                :fixed="false"
                :show-overflow-tooltip="true"
              >
              </el-table-column>
              <el-table-column
                prop="duration"
                label="办理时长"
                width=""
                minWidth="100px"
                align="center"
                :fixed="false"
                :show-overflow-tooltip="true"
              >
              </el-table-column>
              <!-- 操作列 -->
              <el-table-column
                fixed="right"
                label="操作"
                type="operateButton"
                width="400"
                align="left"
              >
                <template #default="scope">
                  <div class="operate-box operate-box-left">
                    <button-component
                      icon=""
                      type="primary"
                      :style="{ 'margin-left': '0px' }"
                      plain
                      compSize="default"
                      buttonText="审批办理"
                    />
                    <button-component
                      icon=""
                      type="info"
                      :style="{ 'margin-left': '10px' }"
                      plain
                      compSize="default"
                      buttonText="进度查询"
                    />
                    <button-component
                      icon=""
                      type="success"
                      :style="{ 'margin-left': '10px' }"
                      plain
                      compSize="default"
                      buttonText="批文预览"
                    />
                  </div>
                </template>
              </el-table-column>
            </el-table>
            <el-pagination
              background
              :popper-class="$setPopperClass('default')"
              layout="total, sizes, prev, pager, next, jumper"
              class="custom-pagination-default"
              :total="table1Total"
              v-model:page-size="table1PageSize"
              :page-sizes="[10, 20, 50, 100]"
              v-model:current-page="table1PageNumber"
            >
            </el-pagination>
          </div>
        </normal-component>
        <template #operateButtonBox>
          <button-component
            plain
            type="success"
            icon=""
            compSize="default"
            buttonText="导出数据"
          />
        </template>
      </card-component>
      <dialog-component
        id="dialog_1"
        class="dialog_1"
        width="800px"
        title="新增申请"
        confirmButtonText="提交申请"
        v-model:dialogVisible="dialog1Flag"
      >
        <steps-component
          id="steps_1"
          class="steps_1"
          :alignCenter="true"
          :stepsItem="[
            { icon: 'User', name: '申请人信息', id: 'UnBaiy' },
            { icon: 'DocumentChecked', name: '申请类型', id: 'dHIMrN' },
            { icon: 'Location', name: '宅基地信息', id: 'InPMUm' },
            { icon: 'Upload', name: '材料上传', id: 'HNTyqL' },
          ]"
        />
        <!-- 表单组件 -->
        <web-form-component
          id="form_1"
          class="form_1 form-render-box"
          ref="form_1"
          :modelOption="modelOption"
        >
          <template v-slot="{ formDisabled, formReadonly }">
            <web-form-item-component
              ref="input_2"
              id="input_2"
              class="input_2"
              label-width="140px"
              label="申请人姓名"
              prop="input_2"
              required
              :formDisabled="formDisabled"
              :formReadonly="formReadonly"
              :rules="[
                {
                  trigger: ['blur', 'change'],
                  message: '请输入申请人姓名',
                  required: true,
                },
              ]"
            >
              <template v-slot="{ formItemDisabled, formItemReadonly }">
                <input-component
                  :formItemReadonly="formItemReadonly"
                  :formItemDisabled="formItemDisabled"
                  placeholder="请输入申请人姓名"
                  v-model="modelOption.input_2"
                />
              </template>
            </web-form-item-component>
            <web-form-item-component
              ref="input_3"
              id="input_3"
              class="input_3"
              label-width="140px"
              label="身份证号"
              prop="input_3"
              required
              :formDisabled="formDisabled"
              :formReadonly="formReadonly"
              :rules="[
                {
                  trigger: ['blur', 'change'],
                  message: '请输入身份证号',
                  required: true,
                },
              ]"
            >
              <template v-slot="{ formItemDisabled, formItemReadonly }">
                <input-component
                  :formItemReadonly="formItemReadonly"
                  :formItemDisabled="formItemDisabled"
                  placeholder="请输入身份证号"
                  v-model="modelOption.input_3"
                />
              </template>
            </web-form-item-component>
            <web-form-item-component
              ref="input_4"
              id="input_4"
              class="input_4"
              label-width="140px"
              label="联系电话"
              prop="input_4"
              required
              :formDisabled="formDisabled"
              :formReadonly="formReadonly"
              :rules="[
                {
                  trigger: ['blur', 'change'],
                  message: '请输入联系电话',
                  required: true,
                },
              ]"
            >
              <template v-slot="{ formItemDisabled, formItemReadonly }">
                <input-component
                  :formItemReadonly="formItemReadonly"
                  :formItemDisabled="formItemDisabled"
                  placeholder="请输入联系电话"
                  v-model="modelOption.input_4"
                />
              </template>
            </web-form-item-component>
            <web-form-item-component
              ref="input_5"
              id="input_5"
              class="input_5"
              label-width="140px"
              label="家庭住址"
              prop="input_5"
              required
              :formDisabled="formDisabled"
              :formReadonly="formReadonly"
              :rules="[
                {
                  trigger: ['blur', 'change'],
                  message: '请输入家庭住址',
                  required: true,
                },
              ]"
            >
              <template v-slot="{ formItemDisabled, formItemReadonly }">
                <input-component
                  :formItemReadonly="formItemReadonly"
                  :formItemDisabled="formItemDisabled"
                  placeholder="请输入家庭住址"
                  v-model="modelOption.input_5"
                />
              </template>
            </web-form-item-component>
          </template>
        </web-form-component>
        <!-- 表单组件 -->
        <web-form-component
          id="form_2"
          class="form_2 form-render-box"
          ref="form_2"
          :modelOption="modelOption"
        >
          <template v-slot="{ formDisabled, formReadonly }">
            <web-form-item-component
              ref="radio_2"
              id="radio_2"
              class="radio_2"
              label-width="140px"
              label="申请类型"
              prop="radio_2"
              required
              :formDisabled="formDisabled"
              :formReadonly="formReadonly"
              :rules="[
                {
                  trigger: ['blur', 'change'],
                  message: '请选择申请类型',
                  required: true,
                },
              ]"
            >
              <template v-slot="{ formItemDisabled, formItemReadonly }">
                <radio-component
                  style="width: 100%"
                  :formItemReadonly="formItemReadonly"
                  :formItemDisabled="formItemDisabled"
                  v-model="modelOption.radio_2"
                  :optionItem="radio2OptionItemsList"
                />
              </template>
            </web-form-item-component>
            <web-form-item-component
              ref="input_6"
              id="input_6"
              class="input_6"
              label-width="140px"
              label="建房用途"
              prop="input_6"
              required
              :formDisabled="formDisabled"
              :formReadonly="formReadonly"
              :rules="[
                {
                  trigger: ['blur', 'change'],
                  message: '请输入建房用途',
                  required: true,
                },
              ]"
            >
              <template v-slot="{ formItemDisabled, formItemReadonly }">
                <input-component
                  :formItemReadonly="formItemReadonly"
                  :formItemDisabled="formItemDisabled"
                  placeholder="请输入建房用途"
                  v-model="modelOption.input_6"
                />
              </template>
            </web-form-item-component>
            <web-form-item-component
              ref="input_7"
              id="input_7"
              class="input_7"
              label-width="140px"
              label="申请面积(㎡)"
              prop="input_7"
              required
              :formDisabled="formDisabled"
              :formReadonly="formReadonly"
              :rules="[
                {
                  trigger: ['blur', 'change'],
                  message: '请输入申请面积',
                  required: true,
                },
              ]"
            >
              <template v-slot="{ formItemDisabled, formItemReadonly }">
                <input-component
                  :formItemReadonly="formItemReadonly"
                  :formItemDisabled="formItemDisabled"
                  placeholder="请输入申请面积"
                  v-model="modelOption.input_7"
                />
              </template>
            </web-form-item-component>
            <web-form-item-component
              ref="input_8"
              id="input_8"
              class="input_8"
              label-width="140px"
              label="选址位置"
              prop="input_8"
              required
              :formDisabled="formDisabled"
              :formReadonly="formReadonly"
              :rules="[
                {
                  trigger: ['blur', 'change'],
                  message: '请输入选址位置',
                  required: true,
                },
              ]"
            >
              <template v-slot="{ formItemDisabled, formItemReadonly }">
                <input-component
                  :formItemReadonly="formItemReadonly"
                  :formItemDisabled="formItemDisabled"
                  placeholder="请输入选址位置"
                  v-model="modelOption.input_8"
                />
              </template>
            </web-form-item-component>
          </template>
        </web-form-component>
        <!-- 表单组件 -->
        <web-form-component
          id="form_3"
          class="form_3 form-render-box"
          ref="form_3"
          :modelOption="modelOption"
        >
          <template v-slot="{ formDisabled, formReadonly }">
            <web-form-item-component
              ref="file_upload_1"
              id="file_upload_1"
              class="file_upload_1"
              label-width="140px"
              label="户籍证明"
              prop="file_upload_1"
              required
              :formDisabled="formDisabled"
              :formReadonly="formReadonly"
              :rules="[
                {
                  trigger: ['blur', 'change'],
                  message: '请上传户籍证明',
                  required: true,
                },
              ]"
            >
              <template v-slot="{ formItemDisabled, formItemReadonly }">
                <file-list-upload-component
                  :formItemReadonly="formItemReadonly"
                  :formItemDisabled="formItemDisabled"
                  :limitTypeArray="[]"
                  v-model:staticFiles="modelOption.file_upload_1"
                />
              </template>
            </web-form-item-component>
            <web-form-item-component
              ref="file_upload_2"
              id="file_upload_2"
              class="file_upload_2"
              label-width="140px"
              label="资格审查证明"
              prop="file_upload_2"
              required
              :formDisabled="formDisabled"
              :formReadonly="formReadonly"
              :rules="[
                {
                  trigger: ['blur', 'change'],
                  message: '请上传资格审查证明',
                  required: true,
                },
              ]"
            >
              <template v-slot="{ formItemDisabled, formItemReadonly }">
                <file-list-upload-component
                  :formItemReadonly="formItemReadonly"
                  :formItemDisabled="formItemDisabled"
                  :limitTypeArray="[]"
                  v-model:staticFiles="modelOption.file_upload_2"
                />
              </template>
            </web-form-item-component>
            <web-form-item-component
              ref="file_upload_3"
              id="file_upload_3"
              class="file_upload_3"
              label-width="140px"
              label="规划选址图"
              prop="file_upload_3"
              required
              :formDisabled="formDisabled"
              :formReadonly="formReadonly"
              :rules="[
                {
                  trigger: ['blur', 'change'],
                  message: '请上传规划选址图',
                  required: true,
                },
              ]"
            >
              <template v-slot="{ formItemDisabled, formItemReadonly }">
                <file-list-upload-component
                  :formItemReadonly="formItemReadonly"
                  :formItemDisabled="formItemDisabled"
                  :limitTypeArray="[]"
                  v-model:staticFiles="modelOption.file_upload_3"
                />
              </template>
            </web-form-item-component>
          </template>
        </web-form-component>
      </dialog-component>
      <dialog-component
        id="dialog_2"
        class="dialog_2"
        width="900px"
        title="审批办理"
        confirmButtonText="提交审批"
        v-model:dialogVisible="dialog2Flag"
      >
        <descriptions-component
          id="descriptions_1"
          class="descriptions_1"
          title="申请人信息"
          :descriptionsItem="descriptions1DescriptionsItem"
          :descriptionsData="descriptions1DescriptionsData"
        />
        <descriptions-component
          id="descriptions_2"
          class="descriptions_2"
          title="申请信息"
          :descriptionsItem="descriptions2DescriptionsItem"
          :descriptionsData="descriptions2DescriptionsData"
        />
        <!-- 表单组件 -->
        <web-form-component
          id="form_4"
          class="form_4 form-render-box"
          ref="form_4"
          :modelOption="modelOption"
        >
          <template v-slot="{ formDisabled, formReadonly }">
            <web-form-item-component
              ref="radio_3"
              id="radio_3"
              class="radio_3"
              label-width="140px"
              label="审批操作"
              prop="radio_3"
              required
              :formDisabled="formDisabled"
              :formReadonly="formReadonly"
              :rules="[
                {
                  trigger: ['blur', 'change'],
                  message: '请选择审批操作',
                  required: true,
                },
              ]"
            >
              <template v-slot="{ formItemDisabled, formItemReadonly }">
                <radio-component
                  style="width: 100%"
                  :formItemReadonly="formItemReadonly"
                  :formItemDisabled="formItemDisabled"
                  v-model="modelOption.radio_3"
                  :optionItem="radio3OptionItemsList"
                />
              </template>
            </web-form-item-component>
            <web-form-item-component
              ref="select_3"
              id="select_3"
              class="select_3"
              label-width="140px"
              label="退回环节"
              prop="select_3"
              :formDisabled="formDisabled"
              :formReadonly="formReadonly"
            >
              <template v-slot="{ formItemDisabled, formItemReadonly }">
                <select-component
                  style="width: 100%"
                  :formItemReadonly="formItemReadonly"
                  :formItemDisabled="formItemDisabled"
                  placeholder="请选择退回环节"
                  :compReadonly="false"
                  v-model="modelOption.select_3"
                  :optionItem="select3OptionItemsList"
                />
              </template>
            </web-form-item-component>
            <web-form-item-component
              ref="textarea_1"
              id="textarea_1"
              class="textarea_1"
              label-width="140px"
              label="审批意见"
              prop="textarea_1"
              required
              :formDisabled="formDisabled"
              :formReadonly="formReadonly"
              :rules="[
                {
                  trigger: ['blur', 'change'],
                  message: '请填写审批意见',
                  required: true,
                },
              ]"
            >
              <template v-slot="{ formItemDisabled, formItemReadonly }">
                <textarea-component
                  :formItemReadonly="formItemReadonly"
                  :formItemDisabled="formItemDisabled"
                  placeholder="请填写审批意见"
                  rows="4"
                  v-model="modelOption.textarea_1"
                />
              </template>
            </web-form-item-component>
          </template>
        </web-form-component>
      </dialog-component>
      <dialog-component
        id="dialog_3"
        class="dialog_3"
        width="700px"
        title="进度查询"
        :cancelButtonVisible="false"
        confirmButtonText="关闭"
        v-model:dialogVisible="dialog3Flag"
      >
        <normal-component id="normal_7" ref="normal_7" class="normal_7">
          <flex-component id="flex_8" ref="flex_8" class="flex_8">
            <flex-component id="flex_9" ref="flex_9" class="flex_9">
              <flex-component id="flex_10" ref="flex_10" class="flex_10">
                <text-component
                  id="text_10"
                  ref="text_10"
                  class="text_10"
                  text="✓"
                />
              </flex-component>
              <normal-component id="normal_8" ref="normal_8" class="normal_8">
              </normal-component>
            </flex-component>
            <normal-component id="normal_9" ref="normal_9" class="normal_9">
              <text-component
                id="text_11"
                ref="text_11"
                class="text_11"
                text="村级审批"
              />
              <text-component
                id="text_12"
                ref="text_12"
                class="text_12"
                text="审批人: 李四"
              />
              <text-component
                id="text_13"
                ref="text_13"
                class="text_13"
                text="审批时间: 2025-01-16 14:20:00"
              />
              <text-component
                id="text_14"
                ref="text_14"
                class="text_14"
                text="审批意见: 符合申请条件，同意提交上级审批"
              />
            </normal-component>
          </flex-component>
          <flex-component id="flex_11" ref="flex_11" class="flex_11">
            <flex-component id="flex_12" ref="flex_12" class="flex_12">
              <flex-component id="flex_13" ref="flex_13" class="flex_13">
                <text-component
                  id="text_15"
                  ref="text_15"
                  class="text_15"
                  text="✓"
                />
              </flex-component>
              <normal-component
                id="normal_10"
                ref="normal_10"
                class="normal_10"
              >
              </normal-component>
            </flex-component>
            <normal-component id="normal_11" ref="normal_11" class="normal_11">
              <text-component
                id="text_16"
                ref="text_16"
                class="text_16"
                text="乡镇审批"
              />
              <text-component
                id="text_17"
                ref="text_17"
                class="text_17"
                text="审批人: 王五"
              />
              <text-component
                id="text_18"
                ref="text_18"
                class="text_18"
                text="审批时间: 2025-01-18 10:15:00"
              />
              <text-component
                id="text_19"
                ref="text_19"
                class="text_19"
                text="审批意见: 经核实，申请材料齐全，同意上报"
              />
            </normal-component>
          </flex-component>
          <flex-component id="flex_14" ref="flex_14" class="flex_14">
            <flex-component id="flex_15" ref="flex_15" class="flex_15">
              <flex-component id="flex_16" ref="flex_16" class="flex_16">
                <text-component
                  id="text_20"
                  ref="text_20"
                  class="text_20"
                  text="•••"
                />
              </flex-component>
            </flex-component>
            <normal-component id="normal_12" ref="normal_12" class="normal_12">
              <text-component
                id="text_21"
                ref="text_21"
                class="text_21"
                text="县级审批"
              />
              <text-component
                id="text_22"
                ref="text_22"
                class="text_22"
                text="待审批中..."
              />
            </normal-component>
          </flex-component>
        </normal-component>
      </dialog-component>
      <dialog-component
        id="dialog_4"
        class="dialog_4"
        width="800px"
        title="批文预览"
        cancelButtonText="下载PDF"
        confirmButtonText="打印"
        cancelButtonType="success"
        v-model:dialogVisible="dialog4Flag"
      >
        <normal-component id="normal_13" ref="normal_13" class="normal_13">
          <text-component
            id="text_23"
            ref="text_23"
            class="text_23"
            text="宅基地批准文件"
          />
          <descriptions-component
            id="descriptions_3"
            class="descriptions_3"
            title=""
            :column="2"
            :descriptionsItem="descriptions3DescriptionsItem"
            :descriptionsData="descriptions3DescriptionsData"
          />
          <normal-component id="normal_14" ref="normal_14" class="normal_14">
            <text-component
              id="text_24"
              ref="text_24"
              class="text_24"
              text="批准单位: 武汉市江岸区自然资源和规划局"
            />
            <text-component
              id="text_25"
              ref="text_25"
              class="text_25"
              text="批准日期: 2025年01月20日"
            />
          </normal-component>
        </normal-component>
      </dialog-component>
    </normal-component>
  </div>
</template>
<script>
import mixin from "./approvalProcess";
import mixinConfig from "./approvalProcessConfig";
export default {
  mixins: [mixin, mixinConfig],
  name: "approvalProcess",
  components: {},
  data() {
    return {
      modelOption: {
        input_5: "",
        input_6: "",
        input_7: "",
        input_8: "",
        select_2: "",
        select_1: "",
        textarea_1: "",
        date_range_picker_1: "",
        radio_3: "",
        radio_2: "",
        file_upload_1: "[]",
        radio_1: "",
        file_upload_2: "[]",
        select_3: "",
        input_1: "",
        input_2: "",
        input_3: "",
        input_4: "",
        file_upload_3: "[]",
      },
      dialog4Flag: false,
      descriptions3DescriptionsData: {
        PiZhunWenHao1: "鄂武宅审字[2025]0001号",
        ShenFenZhengHao3: "420102199001011234",
        PiZhunMianJi4: "120㎡",
        JianFangYongTu5: "自建住宅",
        PiZhunShiJian7: "2025-01-20",
        ShenQingRen2: "张三",
        SiZhiFanWei6: "东至村道，南至李某宅基地，西至王某宅基地，北至农田",
        YouXiaoQi8: "2027-01-20",
      },
      dialog3Flag: false,
      dialog2Flag: false,
      descriptions2DescriptionsData: {
        ShenQingMianJi3: "120㎡",
        JianFangYongTu4: "自建住宅",
        XuanZhiWeiZhi5: "武汉市江岸区某某村东侧",
        ShenQingBianHao1: "WH2025010001",
        ShenQingLeiXing2: "新申请",
        TiJiaoShiJian6: "2025-01-15 10:30:00",
      },
      descriptions1DescriptionsData: {
        ShenFenZhengHao2: "420102199001011234",
        LianXiDianHua3: "13800138000",
        JiaTingZhuZhi4: "武汉市江岸区某某街道某某村1组",
        ShenQingRen1: "张三",
      },
      dialog1Flag: false,
      table1List: [
        {
          applyType: "新申请",
          area: "120",
          applicant: "张三",
          currentStep: "县级审批",
          duration: "5天",
          submitTime: "2025-01-15 10:30:00",
          applyNo: "WH2025010001",
          id: "OVfNYU",
          village: "江岸区某某村1组",
          status: "待县级审批",
        },
        {
          applyType: "流转申请",
          area: "100",
          applicant: "李四",
          currentStep: "乡镇审批",
          duration: "4天",
          submitTime: "2025-01-16 14:20:00",
          applyNo: "WH2025010002",
          id: "DXHOUR",
          village: "江岸区某某村2组",
          status: "待乡镇审批",
        },
        {
          applyType: "新申请",
          area: "150",
          applicant: "王五",
          currentStep: "村级审批",
          duration: "2天",
          submitTime: "2025-01-18 09:15:00",
          applyNo: "WH2025010003",
          id: "OUZWPv",
          village: "江岸区某某村3组",
          status: "待村级审批",
        },
        {
          applyType: "新申请",
          area: "110",
          applicant: "赵六",
          currentStep: "县级审批",
          duration: "10天",
          submitTime: "2025-01-10 11:00:00",
          applyNo: "WH2025010004",
          id: "rQJwiL",
          village: "江岸区某某村4组",
          status: "已通过",
        },
        {
          applyType: "流转申请",
          area: "95",
          applicant: "孙七",
          currentStep: "乡镇审批",
          duration: "8天",
          submitTime: "2025-01-12 15:45:00",
          applyNo: "WH2025010005",
          id: "Cmpgiy",
          village: "江岸区某某村5组",
          status: "已退回",
        },
        {
          applyType: "新申请",
          area: "130",
          applicant: "周八",
          currentStep: "村级审批",
          duration: "6天",
          submitTime: "2025-01-14 08:30:00",
          applyNo: "WH2025010006",
          id: "MDezaP",
          village: "江岸区某某村6组",
          status: "已驳回",
        },
        {
          applyType: "新申请",
          area: "125",
          applicant: "吴九",
          currentStep: "县级审批",
          duration: "3天",
          submitTime: "2025-01-17 13:20:00",
          applyNo: "WH2025010007",
          id: "xWofyj",
          village: "江岸区某某村7组",
          status: "待县级审批",
        },
        {
          applyType: "流转申请",
          area: "105",
          applicant: "郑十",
          currentStep: "乡镇审批",
          duration: "1天",
          submitTime: "2025-01-19 10:10:00",
          applyNo: "WH2025010008",
          id: "ASnqyQ",
          village: "江岸区某某村8组",
          status: "待乡镇审批",
        },
        {
          applyType: "新申请",
          area: "140",
          applicant: "陈一",
          currentStep: "村级审批",
          duration: "1天",
          submitTime: "2025-01-19 16:50:00",
          applyNo: "WH2025010009",
          id: "kOxWYa",
          village: "江岸区某某村9组",
          status: "待村级审批",
        },
        {
          applyType: "新申请",
          area: "115",
          applicant: "黄二",
          currentStep: "县级审批",
          duration: "12天",
          submitTime: "2025-01-08 09:00:00",
          applyNo: "WH2025010010",
          id: "Jemnhi",
          village: "江岸区某某村10组",
          status: "已通过",
        },
      ],
      table1TableRow: {},
      table1PageNumber: 1,
      table1PageSize: 10,
      table1Total: 10,
      table1Selected: [],
      table1SortField: "",
      table1SortType: "",
      table1CustomData: {
        applyType: {
          configData: {
            insertType: "before",
            tagName: "标签",
            tagSize: "mini",
            showDefaultValue: true,
            tagType: "primary",
          },
          filterData: [
            {
              insertType: "before",
              icon: "",
              tagName: "新申请",
              textColor: "",
              textFontSize: "",
              tagSize: "default",
              tagType: "primary",
              text: "",
              value: "新申请",
            },
            {
              insertType: "before",
              icon: "",
              tagName: "流转申请",
              textColor: "",
              textFontSize: "",
              tagSize: "default",
              tagType: "warning",
              text: "",
              value: "流转申请",
            },
          ],
        },
        status: {
          configData: {
            insertType: "before",
            tagName: "标签",
            tagSize: "mini",
            showDefaultValue: true,
            tagType: "primary",
          },
          filterData: [
            {
              insertType: "before",
              icon: "",
              tagName: "待村级审批",
              textColor: "",
              textFontSize: "",
              tagSize: "default",
              tagType: "warning",
              text: "",
              value: "待村级审批",
            },
            {
              insertType: "before",
              icon: "",
              tagName: "待乡镇审批",
              textColor: "",
              textFontSize: "",
              tagSize: "default",
              tagType: "warning",
              text: "",
              value: "待乡镇审批",
            },
            {
              insertType: "before",
              icon: "",
              tagName: "待县级审批",
              textColor: "",
              textFontSize: "",
              tagSize: "default",
              tagType: "warning",
              text: "",
              value: "待县级审批",
            },
            {
              insertType: "before",
              icon: "",
              tagName: "已通过",
              textColor: "",
              textFontSize: "",
              tagSize: "default",
              tagType: "success",
              text: "",
              value: "已通过",
            },
            {
              insertType: "before",
              icon: "",
              tagName: "已退回",
              textColor: "",
              textFontSize: "",
              tagSize: "default",
              tagType: "info",
              text: "",
              value: "已退回",
            },
            {
              insertType: "before",
              icon: "",
              tagName: "已驳回",
              textColor: "",
              textFontSize: "",
              tagSize: "default",
              tagType: "danger",
              text: "",
              value: "已驳回",
            },
          ],
        },
      },
    };
  },
  created() {},
  watch: {
    dialog1Flag(val) {
      if (!val) {
        this.$refs.form_1.resetFields();
        this.$refs.form_2.resetFields();
        this.$refs.form_3.resetFields();
      }
    },
    dialog2Flag(val) {
      if (!val) {
        this.$refs.form_4.resetFields();
      }
    },
  },
  mounted() {},
  methods: {
    table1Select(eventParam) {
      this.table1Selected.length = 0;
      eventParam.forEach((item) => {
        this.table1Selected.push(item);
      });
    },

    table1SelectAll(eventParam) {
      this.table1Selected.length = 0;
      eventParam.forEach((item) => {
        this.table1Selected.push(item);
      });
    },

    table1Mounted() {},
  },
};
</script>
<style lang="less" scoped>
.page_1 {
  min-width: 1300px;
  height: 100%;
  overflow: auto;
  position: relative;
  background-color: #fff;
  box-sizing: border-box;
  overflow: auto;
  .normal_1 {
    padding: 20px 20px 20px 20px;
    overflow-x: auto;
    overflow-y: auto;
    overflow: auto;
    width: 100%;
    box-sizing: border-box;
    height: 100%;
    .flex_1 {
      margin: 0px 0px 15px 0px;
      align-items: center;
      flex-wrap: nowrap;
      display: flex;
      box-sizing: border-box;
      margin-bottom: 15px;
      justify-content: space-between;
      .text_26 {
        margin: 0px 0px 20px 0px;
        overflow-x: hidden;
        color: #303133;
        display: flex;
        box-sizing: border-box;
        font-size: 18px;
        font-weight: bold;
      }
      .flex_2 {
        box-sizing: border-box;
        align-items: center;
        flex-wrap: nowrap;
        justify-content: flex-start;
        display: flex;
        .input_1 {
          width: 300px;
          box-sizing: border-box;
        }
        .button_1 {
          box-sizing: border-box;
          margin-left: 10px;
        }
      }
    }
    .flex_3 {
      margin: 0px 0px 15px 0px;
      flex-wrap: nowrap;
      display: flex;
      width: 100%;
      box-sizing: border-box;
      margin-bottom: 15px;
      justify-content: space-between;
      .flex_4 {
        padding: 20px;
        align-items: center;
        border-radius: 8px;
        flex-wrap: nowrap;
        background: linear-gradient(to bottom, #f2f9fe, #e6f4fe);
        display: flex;
        width: calc(25% - 12px);
        box-sizing: border-box;
        justify-content: space-between;
        .normal_2 {
          box-sizing: border-box;
          .text_2 {
            margin: 0px 0px 10px 0px;
            color: #909399;
            display: block;
            font-size: 14px;
            box-sizing: border-box;
            margin-bottom: 10px;
          }
          .text_3 {
            font-size: 28px;
            box-sizing: border-box;
            color: #409eff;
            font-weight: bold;
            display: block;
          }
        }
        .image_1 {
          width: 50px;
          box-sizing: border-box;
          height: 50px;
        }
      }
      .flex_5 {
        padding: 20px;
        align-items: center;
        border-radius: 8px;
        flex-wrap: nowrap;
        background: linear-gradient(to bottom, #f4fef2, #e7feee);
        display: flex;
        width: calc(25% - 12px);
        box-sizing: border-box;
        justify-content: space-between;
        .normal_3 {
          box-sizing: border-box;
          .text_4 {
            margin: 0px 0px 10px 0px;
            color: #909399;
            display: block;
            font-size: 14px;
            box-sizing: border-box;
            margin-bottom: 10px;
          }
          .text_5 {
            font-size: 28px;
            box-sizing: border-box;
            color: #67c23a;
            font-weight: bold;
            display: block;
          }
        }
        .image_2 {
          width: 50px;
          box-sizing: border-box;
          height: 50px;
        }
      }
      .flex_6 {
        padding: 20px;
        align-items: center;
        border-radius: 8px;
        flex-wrap: nowrap;
        background: linear-gradient(to bottom, #fff7f0, #ffefe0);
        display: flex;
        width: calc(25% - 12px);
        box-sizing: border-box;
        justify-content: space-between;
        .normal_4 {
          box-sizing: border-box;
          .text_6 {
            margin: 0px 0px 10px 0px;
            color: #909399;
            display: block;
            font-size: 14px;
            box-sizing: border-box;
            margin-bottom: 10px;
          }
          .text_7 {
            font-size: 28px;
            box-sizing: border-box;
            color: #e6a23c;
            font-weight: bold;
            display: block;
          }
        }
        .image_3 {
          width: 50px;
          box-sizing: border-box;
          height: 50px;
        }
      }
      .flex_7 {
        padding: 20px;
        align-items: center;
        border-radius: 8px;
        flex-wrap: nowrap;
        background: linear-gradient(to bottom, #f6f6ff, #ededff);
        display: flex;
        width: calc(25% - 12px);
        box-sizing: border-box;
        justify-content: space-between;
        .normal_5 {
          box-sizing: border-box;
          .text_8 {
            margin: 0px 0px 10px 0px;
            color: #909399;
            display: block;
            font-size: 14px;
            box-sizing: border-box;
            margin-bottom: 10px;
          }
          .text_9 {
            font-size: 28px;
            box-sizing: border-box;
            color: #909399;
            font-weight: bold;
            display: block;
          }
        }
        .image_4 {
          width: 50px;
          box-sizing: border-box;
          height: 50px;
        }
      }
    }
    .search_1 {
      padding: 15px 15px 0px 0px;
      background-color: #fff;
      margin: 0px 0px 15px 0px;
      width: 100%;
      box-sizing: border-box;
      margin-bottom: 15px;
      .radio_1 {
        box-sizing: border-box;
      }
      .select_1 {
        box-sizing: border-box;
      }
      .select_2 {
        box-sizing: border-box;
      }
      :deep(.date_range_picker_1) {
        box-sizing: border-box;
      }
    }
    .card_1 {
      width: 100%;
      box-sizing: border-box;
      border-radius: 4px;
      height: calc(100% - 270px);
      .normal_6 {
        width: 100%;
        box-sizing: border-box;
        height: 100%;
        .table_1 {
          padding: 0px 0px 0px 0px;
          box-sizing: border-box;
        }
      }
    }
  }
}
.dialog_1 {
  width: 800px;
  box-sizing: border-box;
  .steps_1 {
    padding: 0px 0px 0px 0px;
    margin: 0px 0px 30px 0px;
    box-sizing: border-box;
    margin-bottom: 30px;
  }
  .form_1 {
    box-sizing: border-box;
    .input_2 {
      width: 50%;
      box-sizing: border-box;
    }
    .input_3 {
      width: 50%;
      box-sizing: border-box;
    }
    .input_4 {
      width: 50%;
      box-sizing: border-box;
    }
    .input_5 {
      width: 100%;
      box-sizing: border-box;
    }
  }
  .form_2 {
    box-sizing: border-box;
    .radio_2 {
      width: 100%;
      box-sizing: border-box;
    }
    .input_6 {
      width: 100%;
      box-sizing: border-box;
    }
    .input_7 {
      width: 50%;
      box-sizing: border-box;
    }
    .input_8 {
      width: 100%;
      box-sizing: border-box;
    }
  }
  .form_3 {
    box-sizing: border-box;
    .file_upload_1 {
      width: 100%;
      box-sizing: border-box;
    }
    .file_upload_2 {
      width: 100%;
      box-sizing: border-box;
    }
    .file_upload_3 {
      width: 100%;
      box-sizing: border-box;
    }
  }
}
.dialog_2 {
  width: 900px;
  box-sizing: border-box;
  .descriptions_1 {
    padding: 0px 0px 0px 0px;
    box-sizing: border-box;
  }
  .descriptions_2 {
    padding: 0px 0px 0px 0px;
    margin: 20px 0px 0px 0px;
    box-sizing: border-box;
    margin-top: 20px;
  }
  .form_4 {
    margin: 30px 0px 0px 0px;
    box-sizing: border-box;
    margin-top: 30px;
    .radio_3 {
      width: 100%;
      box-sizing: border-box;
    }
    .select_3 {
      width: 100%;
      box-sizing: border-box;
    }
    .textarea_1 {
      width: 100%;
      box-sizing: border-box;
    }
  }
}
.dialog_3 {
  width: 700px;
  box-sizing: border-box;
  .normal_7 {
    padding: 20px;
    box-sizing: border-box;
    .flex_8 {
      margin: 0px 0px 30px 0px;
      align-items: flex-start;
      flex-wrap: nowrap;
      display: flex;
      box-sizing: border-box;
      margin-bottom: 30px;
      justify-content: flex-start;
      .flex_9 {
        align-items: center;
        flex-wrap: nowrap;
        flex-direction: column;
        display: flex;
        width: 40px;
        box-sizing: border-box;
        justify-content: flex-start;
        .flex_10 {
          align-items: center;
          border-radius: 50%;
          flex-wrap: nowrap;
          background: #67c23a;
          display: flex;
          width: 30px;
          box-sizing: border-box;
          justify-content: center;
          height: 30px;
          .text_10 {
            font-size: 18px;
            box-sizing: border-box;
            color: #fff;
            display: flex;
          }
        }
        .normal_8 {
          width: 2px;
          box-sizing: border-box;
          background: #67c23a;
          height: 80px;
        }
      }
      .normal_9 {
        padding: 0px 0px 0px 20px;
        box-sizing: border-box;
        padding-left: 20px;
        flex: 1;
        .text_11 {
          margin: 0px 0px 8px 0px;
          color: #303133;
          display: block;
          box-sizing: border-box;
          font-size: 16px;
          margin-bottom: 8px;
          font-weight: bold;
        }
        .text_12 {
          margin: 0px 0px 5px 0px;
          color: #909399;
          display: block;
          font-size: 14px;
          box-sizing: border-box;
          margin-bottom: 5px;
        }
        .text_13 {
          margin: 0px 0px 5px 0px;
          color: #909399;
          display: block;
          font-size: 14px;
          box-sizing: border-box;
          margin-bottom: 5px;
        }
        .text_14 {
          font-size: 14px;
          box-sizing: border-box;
          color: #606266;
          display: block;
        }
      }
    }
    .flex_11 {
      margin: 0px 0px 30px 0px;
      align-items: flex-start;
      flex-wrap: nowrap;
      display: flex;
      box-sizing: border-box;
      margin-bottom: 30px;
      justify-content: flex-start;
      .flex_12 {
        align-items: center;
        flex-wrap: nowrap;
        flex-direction: column;
        display: flex;
        width: 40px;
        box-sizing: border-box;
        justify-content: flex-start;
        .flex_13 {
          align-items: center;
          border-radius: 50%;
          flex-wrap: nowrap;
          background: #67c23a;
          display: flex;
          width: 30px;
          box-sizing: border-box;
          justify-content: center;
          height: 30px;
          .text_15 {
            font-size: 18px;
            box-sizing: border-box;
            color: #fff;
            display: flex;
          }
        }
        .normal_10 {
          width: 2px;
          box-sizing: border-box;
          background: #67c23a;
          height: 80px;
        }
      }
      .normal_11 {
        padding: 0px 0px 0px 20px;
        box-sizing: border-box;
        padding-left: 20px;
        flex: 1;
        .text_16 {
          margin: 0px 0px 8px 0px;
          color: #303133;
          display: block;
          box-sizing: border-box;
          font-size: 16px;
          margin-bottom: 8px;
          font-weight: bold;
        }
        .text_17 {
          margin: 0px 0px 5px 0px;
          color: #909399;
          display: block;
          font-size: 14px;
          box-sizing: border-box;
          margin-bottom: 5px;
        }
        .text_18 {
          margin: 0px 0px 5px 0px;
          color: #909399;
          display: block;
          font-size: 14px;
          box-sizing: border-box;
          margin-bottom: 5px;
        }
        .text_19 {
          font-size: 14px;
          box-sizing: border-box;
          color: #606266;
          display: block;
        }
      }
    }
    .flex_14 {
      box-sizing: border-box;
      align-items: flex-start;
      flex-wrap: nowrap;
      justify-content: flex-start;
      display: flex;
      .flex_15 {
        align-items: center;
        flex-wrap: nowrap;
        flex-direction: column;
        display: flex;
        width: 40px;
        box-sizing: border-box;
        justify-content: flex-start;
        .flex_16 {
          align-items: center;
          border-radius: 50%;
          flex-wrap: nowrap;
          background: #e6a23c;
          display: flex;
          width: 30px;
          box-sizing: border-box;
          justify-content: center;
          height: 30px;
          .text_20 {
            font-size: 18px;
            box-sizing: border-box;
            color: #fff;
            display: flex;
          }
        }
      }
      .normal_12 {
        padding: 0px 0px 0px 20px;
        box-sizing: border-box;
        padding-left: 20px;
        flex: 1;
        .text_21 {
          margin: 0px 0px 8px 0px;
          color: #303133;
          display: block;
          box-sizing: border-box;
          font-size: 16px;
          margin-bottom: 8px;
          font-weight: bold;
        }
        .text_22 {
          font-size: 14px;
          box-sizing: border-box;
          color: #e6a23c;
          display: block;
        }
      }
    }
  }
}
.dialog_4 {
  width: 800px;
  box-sizing: border-box;
  .normal_13 {
    border: 1px solid #dcdfe6;
    padding: 30px;
    box-sizing: border-box;
    background: #fff;
    .text_23 {
      margin: 0px 0px 30px 0px;
      color: #303133;
      text-align: center;
      display: block;
      box-sizing: border-box;
      font-size: 22px;
      margin-bottom: 30px;
      font-weight: bold;
    }
    .descriptions_3 {
      padding: 0px 0px 0px 0px;
      box-sizing: border-box;
    }
    .normal_14 {
      margin: 40px 0px 0px 0px;
      box-sizing: border-box;
      text-align: right;
      margin-top: 40px;
      .text_24 {
        margin: 0px 0px 10px 0px;
        color: #333333;
        display: block;
        font-size: 14px;
        box-sizing: border-box;
        margin-bottom: 10px;
      }
      .text_25 {
        font-size: 14px;
        box-sizing: border-box;
        color: #333333;
        display: block;
      }
    }
  }
}
</style>
