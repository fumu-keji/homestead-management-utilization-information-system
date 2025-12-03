<template>
  <div id="page_1" class="page_1">
    <flex-component id="flex_1" ref="flex_1" class="flex_1">
      <flex-component id="flex_2" ref="flex_2" class="flex_2">
        <flex-component id="flex_3" ref="flex_3" class="flex_3">
          <text-component
            id="text_18"
            ref="text_18"
            class="text_18"
            text="违规监测预警"
          />
          <flex-component id="flex_4" ref="flex_4" class="flex_4">
            <button-component
              id="button_1"
              ref="button_1"
              class="button_1"
              icon="View"
              buttonText="影像对比"
            />
            <button-component
              id="button_2"
              ref="button_2"
              class="button_2"
              type="success"
              icon="Download"
              buttonText="导出数据"
            />
          </flex-component>
        </flex-component>
        <flex-component id="flex_5" ref="flex_5" class="flex_5">
          <flex-component id="flex_6" ref="flex_6" class="flex_6">
            <flex-component id="flex_7" ref="flex_7" class="flex_7">
              <text-component
                id="text_2"
                ref="text_2"
                class="text_2"
                text="疑似图斑总数"
              />
              <text-component
                id="text_3"
                ref="text_3"
                class="text_3"
                text="156"
              />
              <text-component
                id="text_4"
                ref="text_4"
                class="text_4"
                text="较上月增加23个"
              />
            </flex-component>
            <image-component
              id="image_1"
              ref="image_1"
              class="image_1"
              fit=""
              src="8293837581582374.png"
            />
          </flex-component>
          <flex-component id="flex_8" ref="flex_8" class="flex_8">
            <flex-component id="flex_9" ref="flex_9" class="flex_9">
              <text-component
                id="text_5"
                ref="text_5"
                class="text_5"
                text="待核查数"
              />
              <text-component
                id="text_6"
                ref="text_6"
                class="text_6"
                text="68"
              />
              <text-component
                id="text_7"
                ref="text_7"
                class="text_7"
                text="需及时处理"
              />
            </flex-component>
            <image-component
              id="image_2"
              ref="image_2"
              class="image_2"
              fit=""
              src="8293837839532070.png"
            />
          </flex-component>
          <flex-component id="flex_10" ref="flex_10" class="flex_10">
            <flex-component id="flex_11" ref="flex_11" class="flex_11">
              <text-component
                id="text_8"
                ref="text_8"
                class="text_8"
                text="违规案件数"
              />
              <text-component
                id="text_9"
                ref="text_9"
                class="text_9"
                text="42"
              />
              <text-component
                id="text_10"
                ref="text_10"
                class="text_10"
                text="已立案查处"
              />
            </flex-component>
            <image-component
              id="image_3"
              ref="image_3"
              class="image_3"
              fit=""
              src="8293837581582374.png"
            />
          </flex-component>
          <flex-component id="flex_12" ref="flex_12" class="flex_12">
            <flex-component id="flex_13" ref="flex_13" class="flex_13">
              <text-component
                id="text_11"
                ref="text_11"
                class="text_11"
                text="整改中数量"
              />
              <text-component
                id="text_12"
                ref="text_12"
                class="text_12"
                text="28"
              />
              <text-component
                id="text_13"
                ref="text_13"
                class="text_13"
                text="整改进行中"
              />
            </flex-component>
            <image-component
              id="image_4"
              ref="image_4"
              class="image_4"
              fit=""
              src="8293837839532070.png"
            />
          </flex-component>
        </flex-component>
        <normal-component id="normal_1" ref="normal_1" class="normal_1">
          <div id="search_1" class="search_1 search-render-box">
            <div class="search-item search-item-default">
              <span class="search-label" style="width: 75px"> 核查状态 </span>
              <select-component
                ref="select_1"
                id="select_1"
                class="select_1"
                style="width: 250px"
                placeholder="请选择核查状态"
                :compReadonly="false"
                v-model="modelOption.select_1"
                :optionItem="select1OptionItemsList"
              />
            </div>
            <div class="search-item search-item-default">
              <span class="search-label" style="width: 75px"> 发现时间 </span>
              <date-range-picker-component
                ref="date_range_picker_1"
                id="date_range_picker_1"
                class="date_range_picker_1"
                style="width: 250px"
                :editable="true"
                v-model:value="modelOption.date_range_picker_1"
              />
            </div>
            <div class="search-item search-item-default">
              <span class="search-label" style="width: 75px"> 所属乡镇 </span>
              <select-component
                ref="select_2"
                id="select_2"
                class="select_2"
                style="width: 250px"
                placeholder="请选择所属乡镇"
                :compReadonly="false"
                v-model="modelOption.select_2"
                :optionItem="select2OptionItemsList"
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
              max-height="400"
            >
              <!-- 表格列 -->
              <el-table-column
                prop="code"
                label="图斑编号"
                width=""
                minWidth="120"
                align="center"
                :fixed="false"
                :show-overflow-tooltip="true"
              >
              </el-table-column>
              <el-table-column
                prop="findTime"
                label="发现时间"
                width=""
                minWidth="150"
                align="center"
                :fixed="false"
                :show-overflow-tooltip="true"
              >
              </el-table-column>
              <el-table-column
                prop="location"
                label="所属村组"
                width=""
                minWidth="150"
                align="center"
                :fixed="false"
                :show-overflow-tooltip="true"
              >
              </el-table-column>
              <el-table-column
                prop="type"
                label="疑似类型"
                width=""
                minWidth="120"
                align="center"
                :fixed="false"
                :show-overflow-tooltip="true"
              >
                <template #default="scope">
                  <component
                    :is="$tableUtils.setTableColumnCompName('tagText')"
                    :style="$tableUtils.setConfigureComponentStyle('center')"
                    :configObject="table1CustomData.type.configData"
                    :filterArray="table1CustomData.type.filterData"
                    :columnValue="scope.row.type"
                  />
                </template>
              </el-table-column>
              <el-table-column
                prop="area"
                label="图斑面积(㎡)"
                width=""
                minWidth="120"
                align="center"
                :fixed="false"
                :show-overflow-tooltip="true"
              >
              </el-table-column>
              <el-table-column
                prop="status"
                label="核查状态"
                width=""
                minWidth="120"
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
                prop="checker"
                label="核查人"
                width=""
                minWidth="100"
                align="center"
                :fixed="false"
                :show-overflow-tooltip="true"
              >
              </el-table-column>
              <!-- 操作列 -->
              <el-table-column
                label="操作"
                type="operateButton"
                width="280"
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
                      buttonText="核查处理"
                    />
                    <button-component
                      icon=""
                      type="success"
                      :style="{ 'margin-left': '10px' }"
                      plain
                      compSize="default"
                      buttonText="查看详情"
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
              :page-sizes="[10, 20, 50]"
              v-model:current-page="table1PageNumber"
            >
            </el-pagination>
          </div>
          <normal-component id="normal_2" ref="normal_2" class="normal_2">
            <flex-component id="flex_14" ref="flex_14" class="flex_14">
              <text-component
                id="text_14"
                ref="text_14"
                class="text_14"
                text="疑似图斑分布地图"
              />
            </flex-component>
            <map-component
              id="map_1"
              class="map_1"
              ref="map_1"
              :mapAttribute="map1Mapattribute"
              :baseLayer="map1BaseLayer"
            />
          </normal-component>
        </normal-component>
      </flex-component>
      <dialog-component
        id="dialog_1"
        class="dialog_1"
        width="600px"
        title="核查分配"
        v-model:dialogVisible="dialog1Flag"
      >
        <!-- 表单组件 -->
        <web-form-component
          id="form_1"
          class="form_1 form-render-box"
          ref="form_1"
          :modelOption="modelOption"
        >
          <template v-slot="{ formDisabled, formReadonly }">
            <web-form-item-component
              ref="multiple_select_1"
              id="multiple_select_1"
              class="multiple_select_1"
              label-width="140px"
              label="疑似图斑"
              prop="multiple_select_1"
              required
              :formDisabled="formDisabled"
              :formReadonly="formReadonly"
              :rules="[
                {
                  trigger: ['blur', 'change'],
                  message: '请选择疑似图斑',
                  required: true,
                },
              ]"
            >
              <template v-slot="{ formItemDisabled, formItemReadonly }">
                <!-- 多选框 -->
                <multiple-select-component
                  style="width: 100%"
                  :formItemReadonly="formItemReadonly"
                  :formItemDisabled="formItemDisabled"
                  placeholder="请选择疑似图斑"
                  :collapseTags="false"
                  :multipleLimit="0"
                  :compReadonly="false"
                  v-model:value="modelOption.multiple_select_1"
                  :optionItem="multipleSelect1OptionItemsList"
                />
              </template>
            </web-form-item-component>
            <web-form-item-component
              ref="select_3"
              id="select_3"
              class="select_3"
              label-width="140px"
              label="核查人员"
              prop="select_3"
              required
              :formDisabled="formDisabled"
              :formReadonly="formReadonly"
              :rules="[
                {
                  trigger: ['blur', 'change'],
                  message: '请选择核查人员',
                  required: true,
                },
              ]"
            >
              <template v-slot="{ formItemDisabled, formItemReadonly }">
                <select-component
                  style="width: 100%"
                  :formItemReadonly="formItemReadonly"
                  :formItemDisabled="formItemDisabled"
                  placeholder="请选择核查人员"
                  :compReadonly="false"
                  v-model="modelOption.select_3"
                  :optionItem="select3OptionItemsList"
                />
              </template>
            </web-form-item-component>
            <web-form-item-component
              ref="date_picker_1"
              id="date_picker_1"
              class="date_picker_1"
              label-width="140px"
              label="核查期限"
              prop="date_picker_1"
              required
              :formDisabled="formDisabled"
              :formReadonly="formReadonly"
              :rules="[
                {
                  trigger: ['blur', 'change'],
                  message: '请选择核查期限',
                  required: true,
                },
              ]"
            >
              <template v-slot="{ formItemDisabled, formItemReadonly }">
                <date-picker-component
                  style="width: 100%"
                  :formItemReadonly="formItemReadonly"
                  :formItemDisabled="formItemDisabled"
                  placeholder="请选择核查期限"
                  :editable="true"
                  v-model="modelOption.date_picker_1"
                />
              </template>
            </web-form-item-component>
          </template>
        </web-form-component>
      </dialog-component>
      <dialog-component
        id="dialog_2"
        class="dialog_2"
        width="800px"
        title="核查处理"
        confirmButtonText="提交"
        v-model:dialogVisible="dialog2Flag"
      >
        <normal-component id="normal_3" ref="normal_3" class="normal_3">
          <descriptions-component
            id="descriptions_1"
            class="descriptions_1"
            title="图斑基本信息"
            :column="2"
            :descriptionsItem="descriptions1DescriptionsItem"
            :descriptionsData="descriptions1DescriptionsData"
          />
        </normal-component>
        <normal-component id="normal_4" ref="normal_4" class="normal_4">
          <text-component
            id="text_15"
            ref="text_15"
            class="text_15"
            text="影像对比图"
          />
          <flex-component id="flex_15" ref="flex_15" class="flex_15">
            <normal-component id="normal_5" ref="normal_5" class="normal_5">
              <text-component
                id="text_16"
                ref="text_16"
                class="text_16"
                text="基准期影像(2024-10-01)"
              />
              <image-component
                id="image_5"
                ref="image_5"
                class="image_5"
                fit=""
                src="8321892985339938.jpg"
              />
            </normal-component>
            <normal-component id="normal_6" ref="normal_6" class="normal_6">
              <text-component
                id="text_17"
                ref="text_17"
                class="text_17"
                text="对比期影像(2025-01-15)"
              />
              <image-component
                id="image_6"
                ref="image_6"
                class="image_6"
                fit=""
                src="8321892920328226.webp"
              />
            </normal-component>
          </flex-component>
        </normal-component>
        <!-- 表单组件 -->
        <web-form-component
          id="form_2"
          class="form_2 form-render-box"
          ref="form_2"
          :modelOption="modelOption"
        >
          <template v-slot="{ formDisabled, formReadonly }">
            <web-form-item-component
              ref="radio_1"
              id="radio_1"
              class="radio_1"
              label-width="140px"
              label="核查结果"
              prop="radio_1"
              required
              :formDisabled="formDisabled"
              :formReadonly="formReadonly"
              :rules="[
                {
                  trigger: ['blur', 'change'],
                  message: '请选择核查结果',
                  required: true,
                },
              ]"
            >
              <template v-slot="{ formItemDisabled, formItemReadonly }">
                <radio-component
                  style="width: 100%"
                  :formItemReadonly="formItemReadonly"
                  :formItemDisabled="formItemDisabled"
                  v-model="modelOption.radio_1"
                  :optionItem="radio1OptionItemsList"
                />
              </template>
            </web-form-item-component>
            <web-form-item-component
              ref="input_1"
              id="input_1"
              class="input_1"
              label-width="140px"
              label="批准文号"
              prop="input_1"
              :formDisabled="formDisabled"
              :formReadonly="formReadonly"
            >
              <template v-slot="{ formItemDisabled, formItemReadonly }">
                <input-component
                  :formItemReadonly="formItemReadonly"
                  :formItemDisabled="formItemDisabled"
                  placeholder="请输入批准文号"
                  v-model="modelOption.input_1"
                />
              </template>
            </web-form-item-component>
            <web-form-item-component
              ref="select_4"
              id="select_4"
              class="select_4"
              label-width="140px"
              label="违规类型"
              prop="select_4"
              :formDisabled="formDisabled"
              :formReadonly="formReadonly"
            >
              <template v-slot="{ formItemDisabled, formItemReadonly }">
                <select-component
                  style="width: 100%"
                  :formItemReadonly="formItemReadonly"
                  :formItemDisabled="formItemDisabled"
                  placeholder="请选择违规类型"
                  :compReadonly="false"
                  v-model="modelOption.select_4"
                  :optionItem="select4OptionItemsList"
                />
              </template>
            </web-form-item-component>
            <web-form-item-component
              ref="input_2"
              id="input_2"
              class="input_2"
              label-width="140px"
              label="责任人"
              prop="input_2"
              :formDisabled="formDisabled"
              :formReadonly="formReadonly"
            >
              <template v-slot="{ formItemDisabled, formItemReadonly }">
                <input-component
                  :formItemReadonly="formItemReadonly"
                  :formItemDisabled="formItemDisabled"
                  placeholder="请输入责任人姓名"
                  v-model="modelOption.input_2"
                />
              </template>
            </web-form-item-component>
            <web-form-item-component
              ref="file_upload_1"
              id="file_upload_1"
              class="file_upload_1"
              label-width="140px"
              label="现场照片"
              prop="file_upload_1"
              :formDisabled="formDisabled"
              :formReadonly="formReadonly"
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
              ref="textarea_1"
              id="textarea_1"
              class="textarea_1"
              label-width="140px"
              label="误判原因"
              prop="textarea_1"
              :formDisabled="formDisabled"
              :formReadonly="formReadonly"
            >
              <template v-slot="{ formItemDisabled, formItemReadonly }">
                <textarea-component
                  :formItemReadonly="formItemReadonly"
                  :formItemDisabled="formItemDisabled"
                  placeholder="请说明误判原因"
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
        title="违规立案"
        confirmButtonText="立案"
        v-model:dialogVisible="dialog3Flag"
      >
        <!-- 表单组件 -->
        <web-form-component
          id="form_3"
          class="form_3 form-render-box"
          ref="form_3"
          :modelOption="modelOption"
        >
          <template v-slot="{ formDisabled, formReadonly }">
            <web-form-item-component
              ref="input_3"
              id="input_3"
              class="input_3"
              label-width="140px"
              label="图斑编号"
              prop="input_3"
              :formDisabled="formDisabled"
              :formReadonly="formReadonly"
            >
              <template v-slot="{ formItemDisabled, formItemReadonly }">
                <input-component
                  :formItemReadonly="formItemReadonly"
                  :formItemDisabled="formItemDisabled"
                  placeholder=""
                  :compDisabled="true"
                  v-model="modelOption.input_3"
                />
              </template>
            </web-form-item-component>
            <web-form-item-component
              ref="input_4"
              id="input_4"
              class="input_4"
              label-width="140px"
              label="案件编号"
              prop="input_4"
              :formDisabled="formDisabled"
              :formReadonly="formReadonly"
            >
              <template v-slot="{ formItemDisabled, formItemReadonly }">
                <input-component
                  :formItemReadonly="formItemReadonly"
                  :formItemDisabled="formItemDisabled"
                  placeholder=""
                  :compDisabled="true"
                  v-model="modelOption.input_4"
                />
              </template>
            </web-form-item-component>
            <web-form-item-component
              ref="select_5"
              id="select_5"
              class="select_5"
              label-width="140px"
              label="违规类型"
              prop="select_5"
              required
              :formDisabled="formDisabled"
              :formReadonly="formReadonly"
              :rules="[
                {
                  trigger: ['blur', 'change'],
                  message: '请选择违规类型',
                  required: true,
                },
              ]"
            >
              <template v-slot="{ formItemDisabled, formItemReadonly }">
                <select-component
                  style="width: 100%"
                  :formItemReadonly="formItemReadonly"
                  :formItemDisabled="formItemDisabled"
                  placeholder="请选择违规类型"
                  :compReadonly="false"
                  v-model="modelOption.select_5"
                  :optionItem="select5OptionItemsList"
                />
              </template>
            </web-form-item-component>
            <web-form-item-component
              ref="input_5"
              id="input_5"
              class="input_5"
              label-width="140px"
              label="占地面积"
              prop="input_5"
              required
              :formDisabled="formDisabled"
              :formReadonly="formReadonly"
              :rules="[
                {
                  trigger: ['blur', 'change'],
                  message: '请输入占地面积',
                  required: true,
                },
              ]"
            >
              <template v-slot="{ formItemDisabled, formItemReadonly }">
                <input-component
                  :formItemReadonly="formItemReadonly"
                  :formItemDisabled="formItemDisabled"
                  placeholder="请输入占地面积(㎡)"
                  v-model="modelOption.input_5"
                />
              </template>
            </web-form-item-component>
            <web-form-item-component
              ref="input_6"
              id="input_6"
              class="input_6"
              label-width="140px"
              label="建筑面积"
              prop="input_6"
              required
              :formDisabled="formDisabled"
              :formReadonly="formReadonly"
              :rules="[
                {
                  trigger: ['blur', 'change'],
                  message: '请输入建筑面积',
                  required: true,
                },
              ]"
            >
              <template v-slot="{ formItemDisabled, formItemReadonly }">
                <input-component
                  :formItemReadonly="formItemReadonly"
                  :formItemDisabled="formItemDisabled"
                  placeholder="请输入建筑面积(㎡)"
                  v-model="modelOption.input_6"
                />
              </template>
            </web-form-item-component>
            <web-form-item-component
              ref="input_7"
              id="input_7"
              class="input_7"
              label-width="140px"
              label="责任人"
              prop="input_7"
              required
              :formDisabled="formDisabled"
              :formReadonly="formReadonly"
              :rules="[
                {
                  trigger: ['blur', 'change'],
                  message: '请输入责任人',
                  required: true,
                },
              ]"
            >
              <template v-slot="{ formItemDisabled, formItemReadonly }">
                <input-component
                  :formItemReadonly="formItemReadonly"
                  :formItemDisabled="formItemDisabled"
                  placeholder="请输入责任人姓名"
                  v-model="modelOption.input_7"
                />
              </template>
            </web-form-item-component>
            <web-form-item-component
              ref="textarea_2"
              id="textarea_2"
              class="textarea_2"
              label-width="140px"
              label="违法事实"
              prop="textarea_2"
              required
              :formDisabled="formDisabled"
              :formReadonly="formReadonly"
              :rules="[
                {
                  trigger: ['blur', 'change'],
                  message: '请填写违法事实',
                  required: true,
                },
              ]"
            >
              <template v-slot="{ formItemDisabled, formItemReadonly }">
                <textarea-component
                  :formItemReadonly="formItemReadonly"
                  :formItemDisabled="formItemDisabled"
                  placeholder="请详细描述违法事实"
                  rows="4"
                  v-model="modelOption.textarea_2"
                />
              </template>
            </web-form-item-component>
            <web-form-item-component
              ref="select_6"
              id="select_6"
              class="select_6"
              label-width="140px"
              label="执法人员"
              prop="select_6"
              required
              :formDisabled="formDisabled"
              :formReadonly="formReadonly"
              :rules="[
                {
                  trigger: ['blur', 'change'],
                  message: '请选择执法人员',
                  required: true,
                },
              ]"
            >
              <template v-slot="{ formItemDisabled, formItemReadonly }">
                <select-component
                  style="width: 100%"
                  :formItemReadonly="formItemReadonly"
                  :formItemDisabled="formItemDisabled"
                  placeholder="请选择执法人员"
                  :compReadonly="false"
                  v-model="modelOption.select_6"
                  :optionItem="select6OptionItemsList"
                />
              </template>
            </web-form-item-component>
          </template>
        </web-form-component>
      </dialog-component>
      <dialog-component
        id="dialog_4"
        class="dialog_4"
        width="700px"
        title="整改跟踪"
        confirmButtonText="提交"
        v-model:dialogVisible="dialog4Flag"
      >
        <normal-component id="normal_7" ref="normal_7" class="normal_7">
          <descriptions-component
            id="descriptions_2"
            class="descriptions_2"
            title="案件基本信息"
            :column="2"
            :descriptionsItem="descriptions2DescriptionsItem"
            :descriptionsData="descriptions2DescriptionsData"
          />
        </normal-component>
        <!-- 表单组件 -->
        <web-form-component
          id="form_4"
          class="form_4 form-render-box"
          ref="form_4"
          :modelOption="modelOption"
        >
          <template v-slot="{ formDisabled, formReadonly }">
            <web-form-item-component
              ref="radio_2"
              id="radio_2"
              class="radio_2"
              label-width="140px"
              label="整改进度"
              prop="radio_2"
              required
              :formDisabled="formDisabled"
              :formReadonly="formReadonly"
              :rules="[
                {
                  trigger: ['blur', 'change'],
                  message: '请选择整改进度',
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
              ref="file_upload_2"
              id="file_upload_2"
              class="file_upload_2"
              label-width="140px"
              label="整改前照片"
              prop="file_upload_2"
              :formDisabled="formDisabled"
              :formReadonly="formReadonly"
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
              label="整改后照片"
              prop="file_upload_3"
              :formDisabled="formDisabled"
              :formReadonly="formReadonly"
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
            <web-form-item-component
              ref="textarea_3"
              id="textarea_3"
              class="textarea_3"
              label-width="140px"
              label="验收意见"
              prop="textarea_3"
              :formDisabled="formDisabled"
              :formReadonly="formReadonly"
            >
              <template v-slot="{ formItemDisabled, formItemReadonly }">
                <textarea-component
                  :formItemReadonly="formItemReadonly"
                  :formItemDisabled="formItemDisabled"
                  placeholder="请填写验收意见"
                  rows="4"
                  v-model="modelOption.textarea_3"
                />
              </template>
            </web-form-item-component>
          </template>
        </web-form-component>
      </dialog-component>
      <dialog-component
        id="dialog_5"
        class="dialog_5"
        width="900px"
        title="影像对比"
        confirmButtonText="开始对比"
        v-model:dialogVisible="dialog5Flag"
      >
        <!-- 表单组件 -->
        <web-form-component
          id="form_5"
          class="form_5 form-render-box"
          ref="form_5"
          :modelOption="modelOption"
        >
          <template v-slot="{ formDisabled, formReadonly }">
            <web-form-item-component
              ref="date_picker_2"
              id="date_picker_2"
              class="date_picker_2"
              label-width="140px"
              label="基准期"
              prop="date_picker_2"
              required
              :formDisabled="formDisabled"
              :formReadonly="formReadonly"
              :rules="[
                {
                  trigger: ['blur', 'change'],
                  message: '请选择基准期',
                  required: true,
                },
              ]"
            >
              <template v-slot="{ formItemDisabled, formItemReadonly }">
                <date-picker-component
                  style="width: 100%"
                  :formItemReadonly="formItemReadonly"
                  :formItemDisabled="formItemDisabled"
                  placeholder="请选择基准期"
                  :editable="true"
                  v-model="modelOption.date_picker_2"
                />
              </template>
            </web-form-item-component>
            <web-form-item-component
              ref="date_picker_3"
              id="date_picker_3"
              class="date_picker_3"
              label-width="140px"
              label="对比期"
              prop="date_picker_3"
              required
              :formDisabled="formDisabled"
              :formReadonly="formReadonly"
              :rules="[
                {
                  trigger: ['blur', 'change'],
                  message: '请选择对比期',
                  required: true,
                },
              ]"
            >
              <template v-slot="{ formItemDisabled, formItemReadonly }">
                <date-picker-component
                  style="width: 100%"
                  :formItemReadonly="formItemReadonly"
                  :formItemDisabled="formItemDisabled"
                  placeholder="请选择对比期"
                  :editable="true"
                  v-model="modelOption.date_picker_3"
                />
              </template>
            </web-form-item-component>
            <web-form-item-component
              ref="radio_3"
              id="radio_3"
              class="radio_3"
              label-width="140px"
              label="对比区域"
              prop="radio_3"
              required
              :formDisabled="formDisabled"
              :formReadonly="formReadonly"
              :rules="[
                {
                  trigger: ['blur', 'change'],
                  message: '请选择对比区域',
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
              ref="select_7"
              id="select_7"
              class="select_7"
              label-width="140px"
              label="指定乡镇"
              prop="select_7"
              :formDisabled="formDisabled"
              :formReadonly="formReadonly"
            >
              <template v-slot="{ formItemDisabled, formItemReadonly }">
                <select-component
                  style="width: 100%"
                  :formItemReadonly="formItemReadonly"
                  :formItemDisabled="formItemDisabled"
                  placeholder="请选择乡镇"
                  :compReadonly="false"
                  v-model="modelOption.select_7"
                  :optionItem="select7OptionItemsList"
                />
              </template>
            </web-form-item-component>
          </template>
        </web-form-component>
      </dialog-component>
    </flex-component>
  </div>
</template>
<script>
import mixin from "./violationMonitoring";
import mixinConfig from "./violationMonitoringConfig";
export default {
  mixins: [mixin, mixinConfig],
  name: "violationMonitoring",
  components: {},
  data() {
    return {
      modelOption: {
        date_picker_3: "",
        date_picker_2: "",
        date_picker_1: "",
        input_5: "",
        input_6: "",
        input_7: "",
        textarea_3: "",
        textarea_1: "",
        textarea_2: "",
        radio_3: "",
        radio_2: "",
        radio_1: "",
        multiple_select_1: "",
        select_2: "",
        select_1: "",
        date_range_picker_1: "",
        select_7: "",
        file_upload_1: "[]",
        file_upload_2: "[]",
        select_4: "",
        select_3: "",
        select_6: "",
        select_5: "",
        input_1: "",
        input_2: "",
        input_3: "",
        input_4: "",
        file_upload_3: "[]",
      },
      dialog5Flag: false,
      dialog4Flag: false,
      descriptions2DescriptionsData: {
        TuBanBianHao2: "TB202501001",
        AnJianBianHao1: "AJ202501001",
        ZeRenRen4: "李某某",
        WeiGuiLeiXing3: "未批先建",
        ZhanDiMianJi5: "85.6㎡",
        JianZhuMianJi6: "120.0㎡",
      },
      dialog3Flag: false,
      dialog2Flag: false,
      descriptions1DescriptionsData: {
        TuBanBianHao1: "TB202501001",
        FaXianShiJian2: "2025-01-15 14:30:25",
        YiSiLeiXing5: "新增建筑",
        HeChaRen6: "张三",
        TuBanMianJi4: "85.6㎡",
        SuoShuCunZu3: "东风镇新华村三组",
      },
      dialog1Flag: false,
      map1BaseLayer: {
        terrainNoteUrl:
          "http://t1.tianditu.gov.cn/cta_c/wmts?tk=03dd8495c94ffa92a3f1ffe4ed647be8",
        vectorBaseLayerName: "vec",
        terrainBaseUrl:
          "http://t1.tianditu.gov.cn/ter_c/wmts?tk=03dd8495c94ffa92a3f1ffe4ed647be8",
        vectorNoteLayerName: "cva",
        imageBaseLayerName: "img",
        imageNoteUrl:
          "http://t1.tianditu.gov.cn/cia_c/wmts?tk=03dd8495c94ffa92a3f1ffe4ed647be8",
        vectorBaseUrl:
          "http://t1.tianditu.gov.cn/vec_c/wmts?tk=03dd8495c94ffa92a3f1ffe4ed647be8",
        imageNoteLayerName: "cia",
        terrainNoteLayerName: "cta",
        imageBaseUrl:
          "http://t1.tianditu.gov.cn/img_c/wmts?tk=03dd8495c94ffa92a3f1ffe4ed647be8",
        terrainBaseLayerName: "ter",
        vectorNoteUrl:
          "http://t1.tianditu.gov.cn/cva_c/wmts?tk=03dd8495c94ffa92a3f1ffe4ed647be8",
      },
      map1Mapattribute: {
        mapToggleAttr: {
          bottom: 5,
          show: true,
          right: 1,
        },
        defaultZoom: 10,
        maxZoom: 22,
        baseLayerSource: "mapWorld",
        toolBarAttr: {
          area: true,
          length: true,
          draw: true,
          right: 1,
          fullscreen: true,
          top: 5,
          position: true,
        },
        zoomAttr: {
          show: true,
          right: 1,
          top: 60,
        },
        minZoom: 2,
        suffix: "",
        showBaseLayer: true,
        staticImgUrl: "",
        scaleAttr: {
          bottom: 3,
          show: true,
          left: 35,
        },
        baseLayerToken: "03dd8495c94ffa92a3f1ffe4ed647be8",
        defaultCenterPoint: "114.300894,30.594360",
        coordinateAttr: {
          bottom: 5,
          show: true,
          left: 0,
        },
        projection: "EPSG:4490",
      },
      table1List: [
        {
          area: "85.6",
          findTime: "2025-01-15 14:30:25",
          code: "TB202501001",
          checker: "张三",
          type: "新增建筑",
          location: "东风镇新华村三组",
          id: "ziXDbP",
          status: "待核查",
        },
        {
          area: "120.3",
          findTime: "2025-01-16 09:15:30",
          code: "TB202501002",
          checker: "李四",
          type: "地类变化",
          location: "西山镇光明村一组",
          id: "PterRp",
          status: "核查中",
        },
        {
          area: "95.8",
          findTime: "2025-01-17 16:45:10",
          code: "TB202501003",
          checker: "王五",
          type: "新增建筑",
          location: "南河镇建设村二组",
          id: "PwWNAT",
          status: "已核查",
        },
        {
          area: "68.2",
          findTime: "2025-01-18 11:20:45",
          code: "TB202501004",
          checker: "赵六",
          type: "地类变化",
          location: "北岸镇幸福村四组",
          id: "BZrTdu",
          status: "待核查",
        },
        {
          area: "152.4",
          findTime: "2025-01-19 13:55:20",
          code: "TB202501005",
          checker: "张三",
          type: "新增建筑",
          location: "中心镇和平村五组",
          id: "wCulBM",
          status: "核查中",
        },
        {
          area: "75.9",
          findTime: "2025-01-20 08:30:15",
          code: "TB202501006",
          checker: "李四",
          type: "地类变化",
          location: "东风镇民主村六组",
          id: "YWyLXo",
          status: "误判",
        },
        {
          area: "110.6",
          findTime: "2025-01-21 15:10:35",
          code: "TB202501007",
          checker: "王五",
          type: "新增建筑",
          location: "西山镇团结村七组",
          id: "GtSEBK",
          status: "待核查",
        },
        {
          area: "88.3",
          findTime: "2025-01-22 10:25:50",
          code: "TB202501008",
          checker: "赵六",
          type: "地类变化",
          location: "南河镇复兴村八组",
          id: "kiRouQ",
          status: "已核查",
        },
        {
          area: "135.7",
          findTime: "2025-01-23 14:40:28",
          code: "TB202501009",
          checker: "张三",
          type: "新增建筑",
          location: "北岸镇进步村九组",
          id: "scIMKE",
          status: "核查中",
        },
        {
          area: "92.1",
          findTime: "2025-01-24 09:05:12",
          code: "TB202501010",
          checker: "李四",
          type: "地类变化",
          location: "中心镇发展村十组",
          id: "xJagdb",
          status: "待核查",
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
        type: {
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
              tagName: "新增建筑",
              textColor: "",
              textFontSize: "",
              tagSize: "default",
              tagType: "warning",
              text: "",
              value: "新增建筑",
            },
            {
              insertType: "before",
              icon: "",
              tagName: "地类变化",
              textColor: "",
              textFontSize: "",
              tagSize: "default",
              tagType: "danger",
              text: "",
              value: "地类变化",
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
              tagName: "待核查",
              textColor: "",
              textFontSize: "",
              tagSize: "default",
              tagType: "info",
              text: "",
              value: "待核查",
            },
            {
              insertType: "before",
              icon: "",
              tagName: "核查中",
              textColor: "",
              textFontSize: "",
              tagSize: "default",
              tagType: "warning",
              text: "",
              value: "核查中",
            },
            {
              insertType: "before",
              icon: "",
              tagName: "已核查",
              textColor: "",
              textFontSize: "",
              tagSize: "default",
              tagType: "success",
              text: "",
              value: "已核查",
            },
            {
              insertType: "before",
              icon: "",
              tagName: "误判",
              textColor: "",
              textFontSize: "",
              tagSize: "default",
              tagType: "danger",
              text: "",
              value: "误判",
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
      }
    },
    dialog5Flag(val) {
      if (!val) {
        this.$refs.form_5.resetFields();
      }
    },
    dialog2Flag(val) {
      if (!val) {
        this.$refs.form_2.resetFields();
      }
    },
    dialog3Flag(val) {
      if (!val) {
        this.$refs.form_3.resetFields();
      }
    },
    dialog4Flag(val) {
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
  .flex_1 {
    padding: 20px 20px 20px 20px;
    flex-wrap: nowrap;
    display: flex;
    width: 100%;
    box-sizing: border-box;
    justify-content: flex-start;
    height: 100%;
    .flex_2 {
      flex-wrap: nowrap;
      flex-direction: column;
      display: flex;
      width: 100%;
      box-sizing: border-box;
      justify-content: flex-start;
      height: 100%;
      .flex_3 {
        margin: 0px 0px 15px 0px;
        align-items: center;
        flex-wrap: nowrap;
        display: flex;
        box-sizing: border-box;
        margin-bottom: 15px;
        justify-content: space-between;
        .text_18 {
          margin: 0px 0px 20px 0px;
          overflow-x: hidden;
          color: #303133;
          display: flex;
          box-sizing: border-box;
          font-size: 18px;
          font-weight: bold;
        }
        .flex_4 {
          box-sizing: border-box;
          align-items: center;
          flex-wrap: nowrap;
          justify-content: flex-start;
          display: flex;
          .button_1 {
            box-sizing: border-box;
            margin-left: 0px;
          }
          .button_2 {
            box-sizing: border-box;
            margin-left: 10px;
          }
        }
      }
      .flex_5 {
        padding: 20px 0px 20px 0px;
        border-radius: 10px 10px 10px 10px;
        flex-wrap: nowrap;
        gap: 20px;
        display: flex;
        width: 100%;
        box-sizing: border-box;
        justify-content: flex-start;
        height: 170px;
        .flex_6 {
          padding: 20px;
          align-items: center;
          border-radius: 10px;
          flex-wrap: nowrap;
          flex: 1;
          background: linear-gradient(to bottom, #f2f9fe, #e6f4fe);
          display: flex;
          box-sizing: border-box;
          justify-content: space-between;
          .flex_7 {
            flex-wrap: nowrap;
            flex-direction: column;
            display: flex;
            gap: 10px;
            box-sizing: border-box;
            justify-content: flex-start;
            .text_2 {
              font-size: 14px;
              box-sizing: border-box;
              color: #909399;
              display: flex;
            }
            .text_3 {
              font-size: 32px;
              box-sizing: border-box;
              color: #303133;
              font-weight: bold;
              display: flex;
            }
            .text_4 {
              font-size: 12px;
              box-sizing: border-box;
              color: #909399;
              display: flex;
            }
          }
          .image_1 {
            width: 60px;
            box-sizing: border-box;
            height: 60px;
          }
        }
        .flex_8 {
          padding: 20px;
          align-items: center;
          border-radius: 10px;
          flex-wrap: nowrap;
          flex: 1;
          background: linear-gradient(to bottom, #f4fef2, #e7feee);
          display: flex;
          box-sizing: border-box;
          justify-content: space-between;
          .flex_9 {
            flex-wrap: nowrap;
            flex-direction: column;
            display: flex;
            gap: 10px;
            box-sizing: border-box;
            justify-content: flex-start;
            .text_5 {
              font-size: 14px;
              box-sizing: border-box;
              color: #909399;
              display: flex;
            }
            .text_6 {
              font-size: 32px;
              box-sizing: border-box;
              color: #303133;
              font-weight: bold;
              display: flex;
            }
            .text_7 {
              font-size: 12px;
              box-sizing: border-box;
              color: #909399;
              display: flex;
            }
          }
          .image_2 {
            width: 60px;
            box-sizing: border-box;
            height: 60px;
          }
        }
        .flex_10 {
          padding: 20px;
          align-items: center;
          border-radius: 10px;
          flex-wrap: nowrap;
          flex: 1;
          background: linear-gradient(to bottom, #f6f6ff, #ededff);
          display: flex;
          box-sizing: border-box;
          justify-content: space-between;
          .flex_11 {
            flex-wrap: nowrap;
            flex-direction: column;
            display: flex;
            gap: 10px;
            box-sizing: border-box;
            justify-content: flex-start;
            .text_8 {
              font-size: 14px;
              box-sizing: border-box;
              color: #909399;
              display: flex;
            }
            .text_9 {
              font-size: 32px;
              box-sizing: border-box;
              color: #303133;
              font-weight: bold;
              display: flex;
            }
            .text_10 {
              font-size: 12px;
              box-sizing: border-box;
              color: #909399;
              display: flex;
            }
          }
          .image_3 {
            width: 60px;
            box-sizing: border-box;
            height: 60px;
          }
        }
        .flex_12 {
          padding: 20px;
          align-items: center;
          border-radius: 10px;
          flex-wrap: nowrap;
          flex: 1;
          background: linear-gradient(to bottom, #f8fafc, #f1f5f9);
          display: flex;
          box-sizing: border-box;
          justify-content: space-between;
          .flex_13 {
            flex-wrap: nowrap;
            flex-direction: column;
            display: flex;
            gap: 10px;
            box-sizing: border-box;
            justify-content: flex-start;
            .text_11 {
              font-size: 14px;
              box-sizing: border-box;
              color: #909399;
              display: flex;
            }
            .text_12 {
              font-size: 32px;
              box-sizing: border-box;
              color: #303133;
              font-weight: bold;
              display: flex;
            }
            .text_13 {
              font-size: 12px;
              box-sizing: border-box;
              color: #909399;
              display: flex;
            }
          }
          .image_4 {
            width: 60px;
            box-sizing: border-box;
            height: 60px;
          }
        }
      }
      .normal_1 {
        padding: 0px 0px 0px 0px;
        margin: 10px 0px 0px 0px;
        overflow-x: auto;
        overflow-y: auto;
        overflow: auto;
        flex: 1;
        width: 100%;
        box-sizing: border-box;
        .search_1 {
          width: 100%;
          padding: 15px 15px 0px 0px;
          background-color: #fff;
          box-sizing: border-box;
          .select_1 {
            box-sizing: border-box;
          }
          :deep(.date_range_picker_1) {
            box-sizing: border-box;
          }
          .select_2 {
            box-sizing: border-box;
          }
        }
        .table_1 {
          width: 100%;
          padding: 0px 0px 0px 0px;
          box-sizing: border-box;
        }
        .normal_2 {
          box-sizing: border-box;
          background-color: #fff;
          margin: 20px 0px 0px 0px;
          border-radius: 10px;
          margin-top: 20px;
          .flex_14 {
            margin: 0px 0px 15px 0px;
            align-items: center;
            flex-wrap: nowrap;
            display: flex;
            box-sizing: border-box;
            margin-bottom: 15px;
            justify-content: space-between;
            .text_14 {
              font-size: 16px;
              box-sizing: border-box;
              color: #303133;
              font-weight: bold;
              display: flex;
            }
          }
          .map_1 {
            width: 100%;
            box-sizing: border-box;
            position: relative;
            height: 500px;
          }
        }
      }
    }
  }
}
.dialog_1 {
  width: 600px;
  box-sizing: border-box;
  .form_1 {
    box-sizing: border-box;
    .multiple_select_1 {
      width: 100%;
      box-sizing: border-box;
    }
    .select_3 {
      width: 100%;
      box-sizing: border-box;
    }
    .date_picker_1 {
      width: 100%;
      box-sizing: border-box;
    }
  }
}
.dialog_2 {
  width: 800px;
  box-sizing: border-box;
  .normal_3 {
    margin: 0px 0px 20px 0px;
    box-sizing: border-box;
    margin-bottom: 20px;
    .descriptions_1 {
      padding: 0px 0px 0px 0px;
      box-sizing: border-box;
    }
  }
  .normal_4 {
    margin: 0px 0px 20px 0px;
    box-sizing: border-box;
    margin-bottom: 20px;
    .text_15 {
      margin: 0px 0px 10px 0px;
      color: #303133;
      display: flex;
      box-sizing: border-box;
      font-size: 14px;
      margin-bottom: 10px;
      font-weight: bold;
    }
    .flex_15 {
      margin: 10px 0px 0px 0px;
      flex-wrap: nowrap;
      display: flex;
      gap: 20px;
      box-sizing: border-box;
      justify-content: flex-start;
      margin-top: 10px;
      .normal_5 {
        flex: 1;
        box-sizing: border-box;
        .text_16 {
          margin: 0px 0px 5px 0px;
          color: #909399;
          display: flex;
          font-size: 12px;
          box-sizing: border-box;
          margin-bottom: 5px;
        }
        .image_5 {
          width: 100%;
          box-sizing: border-box;
          border-radius: 5px;
          height: 200px;
        }
      }
      .normal_6 {
        flex: 1;
        box-sizing: border-box;
        .text_17 {
          margin: 0px 0px 5px 0px;
          color: #909399;
          display: flex;
          font-size: 12px;
          box-sizing: border-box;
          margin-bottom: 5px;
        }
        .image_6 {
          width: 100%;
          box-sizing: border-box;
          border-radius: 5px;
          height: 200px;
        }
      }
    }
  }
  .form_2 {
    box-sizing: border-box;
    .radio_1 {
      width: 100%;
      box-sizing: border-box;
    }
    .input_1 {
      width: 100%;
      box-sizing: border-box;
    }
    .select_4 {
      width: 100%;
      box-sizing: border-box;
    }
    .input_2 {
      width: 100%;
      box-sizing: border-box;
    }
    .file_upload_1 {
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
  .form_3 {
    box-sizing: border-box;
    .input_3 {
      width: 100%;
      box-sizing: border-box;
    }
    .input_4 {
      width: 100%;
      box-sizing: border-box;
    }
    .select_5 {
      width: 100%;
      box-sizing: border-box;
    }
    .input_5 {
      width: 50%;
      box-sizing: border-box;
    }
    .input_6 {
      width: 50%;
      box-sizing: border-box;
    }
    .input_7 {
      width: 100%;
      box-sizing: border-box;
    }
    .textarea_2 {
      width: 100%;
      box-sizing: border-box;
    }
    .select_6 {
      width: 100%;
      box-sizing: border-box;
    }
  }
}
.dialog_4 {
  width: 700px;
  box-sizing: border-box;
  .normal_7 {
    margin: 0px 0px 20px 0px;
    box-sizing: border-box;
    margin-bottom: 20px;
    .descriptions_2 {
      padding: 0px 0px 0px 0px;
      box-sizing: border-box;
    }
  }
  .form_4 {
    box-sizing: border-box;
    .radio_2 {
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
    .textarea_3 {
      width: 100%;
      box-sizing: border-box;
    }
  }
}
.dialog_5 {
  width: 900px;
  box-sizing: border-box;
  .form_5 {
    box-sizing: border-box;
    .date_picker_2 {
      width: 50%;
      box-sizing: border-box;
    }
    .date_picker_3 {
      width: 50%;
      box-sizing: border-box;
    }
    .radio_3 {
      width: 100%;
      box-sizing: border-box;
    }
    .select_7 {
      width: 100%;
      box-sizing: border-box;
    }
  }
}
</style>
