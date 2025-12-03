<template>
  <div id="page_1" class="page_1">
    <flex-component id="flex_1" ref="flex_1" class="flex_1">
      <flex-component id="flex_2" ref="flex_2" class="flex_2">
        <flex-component id="flex_3" ref="flex_3" class="flex_3">
          <text-component
            id="text_16"
            ref="text_16"
            class="text_16"
            text="宅基地档案管理"
          />
          <flex-component id="flex_4" ref="flex_4" class="flex_4">
            <input-component
              ref="input_1"
              id="input_1"
              class="input_1"
              placeholder="请输入户主/身份证/编号搜索"
              v-model="modelOption.input_1"
            />
            <button-component
              id="button_1"
              ref="button_1"
              class="button_1"
              buttonText="新增档案"
            />
            <button-component
              id="button_2"
              ref="button_2"
              class="button_2"
              type="success"
              buttonText="导出档案"
            />
          </flex-component>
        </flex-component>
        <flex-component id="flex_5" ref="flex_5" class="flex_5">
          <flex-component id="flex_6" ref="flex_6" class="flex_6">
            <flex-component id="flex_7" ref="flex_7" class="flex_7">
              <flex-component id="flex_8" ref="flex_8" class="flex_8">
                <text-component
                  id="text_2"
                  ref="text_2"
                  class="text_2"
                  text="档案总数"
                />
                <text-component
                  id="text_3"
                  ref="text_3"
                  class="text_3"
                  text="1,245"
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
            <text-component
              id="text_4"
              ref="text_4"
              class="text_4"
              text="累计建档数量"
            />
          </flex-component>
          <flex-component id="flex_9" ref="flex_9" class="flex_9">
            <flex-component id="flex_10" ref="flex_10" class="flex_10">
              <flex-component id="flex_11" ref="flex_11" class="flex_11">
                <text-component
                  id="text_5"
                  ref="text_5"
                  class="text_5"
                  text="已登记数"
                />
                <text-component
                  id="text_6"
                  ref="text_6"
                  class="text_6"
                  text="1,089"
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
            <text-component
              id="text_7"
              ref="text_7"
              class="text_7"
              text="信息完整档案"
            />
          </flex-component>
          <flex-component id="flex_12" ref="flex_12" class="flex_12">
            <flex-component id="flex_13" ref="flex_13" class="flex_13">
              <flex-component id="flex_14" ref="flex_14" class="flex_14">
                <text-component
                  id="text_8"
                  ref="text_8"
                  class="text_8"
                  text="待完善数"
                />
                <text-component
                  id="text_9"
                  ref="text_9"
                  class="text_9"
                  text="123"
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
            <text-component
              id="text_10"
              ref="text_10"
              class="text_10"
              text="信息待补充档案"
            />
          </flex-component>
          <flex-component id="flex_15" ref="flex_15" class="flex_15">
            <flex-component id="flex_16" ref="flex_16" class="flex_16">
              <flex-component id="flex_17" ref="flex_17" class="flex_17">
                <text-component
                  id="text_11"
                  ref="text_11"
                  class="text_11"
                  text="变更中数"
                />
                <text-component
                  id="text_12"
                  ref="text_12"
                  class="text_12"
                  text="33"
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
            <text-component
              id="text_13"
              ref="text_13"
              class="text_13"
              text="权属变更处理中"
            />
          </flex-component>
        </flex-component>
        <normal-component id="normal_1" ref="normal_1" class="normal_1">
          <div id="search_1" class="search_1 search-render-box">
            <div class="search-item search-item-default">
              <span class="search-label" style="width: 80px"> 所属乡镇 </span>
              <select-component
                ref="select_1"
                id="select_1"
                class="select_1"
                style="width: 200px"
                placeholder="请选择乡镇"
                :compReadonly="false"
                v-model="modelOption.select_1"
                :optionItem="select1OptionItemsList"
              />
            </div>
            <div class="search-item search-item-default">
              <span class="search-label" style="width: 80px"> 所属村组 </span>
              <select-component
                ref="select_2"
                id="select_2"
                class="select_2"
                style="width: 200px"
                placeholder="请选择村组"
                :compReadonly="false"
                v-model="modelOption.select_2"
                :optionItem="select2OptionItemsList"
              />
            </div>
            <div class="search-item search-item-default">
              <span class="search-label" style="width: 80px"> 档案状态 </span>
              <select-component
                ref="select_3"
                id="select_3"
                class="select_3"
                style="width: 200px"
                placeholder="请选择状态"
                :compReadonly="false"
                v-model="modelOption.select_3"
                :optionItem="select3OptionItemsList"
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
              max-height="500"
            >
              <!-- 表格列 -->
              <el-table-column
                prop="archiveCode"
                label="宅基地编号"
                width=""
                minWidth="160"
                align="center"
                :fixed="false"
                :show-overflow-tooltip="true"
              >
              </el-table-column>
              <el-table-column
                prop="ownerName"
                label="户主姓名"
                width=""
                minWidth="100"
                align="center"
                :fixed="false"
                :show-overflow-tooltip="true"
              >
              </el-table-column>
              <el-table-column
                prop="idCard"
                label="身份证号"
                width=""
                minWidth="180"
                align="center"
                :fixed="false"
                :show-overflow-tooltip="true"
              >
              </el-table-column>
              <el-table-column
                prop="village"
                label="所属村组"
                width=""
                minWidth="150"
                align="center"
                :fixed="false"
                :show-overflow-tooltip="true"
              >
              </el-table-column>
              <el-table-column
                prop="landArea"
                label="宅基地面积(㎡)"
                width=""
                minWidth="140"
                align="center"
                :fixed="false"
                :show-overflow-tooltip="true"
              >
              </el-table-column>
              <el-table-column
                prop="buildArea"
                label="建筑面积(㎡)"
                width=""
                minWidth="130"
                align="center"
                :fixed="false"
                :show-overflow-tooltip="true"
              >
              </el-table-column>
              <el-table-column
                prop="approvalDate"
                label="审批时间"
                width=""
                minWidth="120"
                align="center"
                :fixed="false"
                :show-overflow-tooltip="true"
              >
              </el-table-column>
              <el-table-column
                prop="status"
                label="档案状态"
                width=""
                minWidth="100"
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
              <!-- 操作列 -->
              <el-table-column
                label="操作"
                type="operateButton"
                width="358"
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
                      buttonText="详情"
                    />
                    <button-component
                      icon=""
                      type="success"
                      :style="{ 'margin-left': '10px' }"
                      plain
                      compSize="default"
                      buttonText="编辑"
                    />
                    <button-component
                      icon=""
                      type="warning"
                      :style="{ 'margin-left': '10px' }"
                      plain
                      compSize="default"
                      buttonText="定位"
                    />
                    <button-component
                      icon=""
                      type="danger"
                      :style="{ 'margin-left': '10px' }"
                      plain
                      compSize="default"
                      buttonText="删除"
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
      </flex-component>
      <dialog-component
        id="dialog_1"
        class="dialog_1"
        width="900px"
        title="新增宅基地档案"
        confirmButtonText="保存"
        v-model:dialogVisible="dialog1Flag"
      >
        <!-- 选项卡 -->
        <el-tabs
          id="tabs_1"
          class="tabs_1 tabs-render-box default-tabs custom-tabs-default"
          :style="{ '--tabsItemColor': '#303133' }"
          v-model="tabs1ActiveName"
          tab-position="top"
          type=""
        >
          <el-tab-pane name="Gcarse" label="基础信息">
            <template v-if="tabs1ActiveName === 'Gcarse'">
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
                    label="户主姓名"
                    prop="input_2"
                    required
                    :formDisabled="formDisabled"
                    :formReadonly="formReadonly"
                    :rules="[
                      {
                        trigger: ['blur', 'change'],
                        message: '请输入户主姓名',
                        required: true,
                      },
                    ]"
                  >
                    <template v-slot="{ formItemDisabled, formItemReadonly }">
                      <input-component
                        :formItemReadonly="formItemReadonly"
                        :formItemDisabled="formItemDisabled"
                        placeholder="请输入户主姓名"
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
                    :formDisabled="formDisabled"
                    :formReadonly="formReadonly"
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
                    label="家庭人口"
                    prop="input_5"
                    :formDisabled="formDisabled"
                    :formReadonly="formReadonly"
                  >
                    <template v-slot="{ formItemDisabled, formItemReadonly }">
                      <input-component
                        :formItemReadonly="formItemReadonly"
                        :formItemDisabled="formItemDisabled"
                        placeholder="请输入家庭人口数"
                        v-model="modelOption.input_5"
                      />
                    </template>
                  </web-form-item-component>
                  <web-form-item-component
                    ref="select_4"
                    id="select_4"
                    class="select_4"
                    label-width="140px"
                    label="所属乡镇"
                    prop="select_4"
                    required
                    :formDisabled="formDisabled"
                    :formReadonly="formReadonly"
                    :rules="[
                      {
                        trigger: ['blur', 'change'],
                        message: '请选择所属乡镇',
                        required: true,
                      },
                    ]"
                  >
                    <template v-slot="{ formItemDisabled, formItemReadonly }">
                      <select-component
                        style="width: 100%"
                        :formItemReadonly="formItemReadonly"
                        :formItemDisabled="formItemDisabled"
                        placeholder="请选择所属乡镇"
                        :compReadonly="false"
                        v-model="modelOption.select_4"
                        :optionItem="select4OptionItemsList"
                      />
                    </template>
                  </web-form-item-component>
                  <web-form-item-component
                    ref="select_5"
                    id="select_5"
                    class="select_5"
                    label-width="140px"
                    label="所属村组"
                    prop="select_5"
                    required
                    :formDisabled="formDisabled"
                    :formReadonly="formReadonly"
                    :rules="[
                      {
                        trigger: ['blur', 'change'],
                        message: '请选择所属村组',
                        required: true,
                      },
                    ]"
                  >
                    <template v-slot="{ formItemDisabled, formItemReadonly }">
                      <select-component
                        style="width: 100%"
                        :formItemReadonly="formItemReadonly"
                        :formItemDisabled="formItemDisabled"
                        placeholder="请选择所属村组"
                        :compReadonly="false"
                        v-model="modelOption.select_5"
                        :optionItem="select5OptionItemsList"
                      />
                    </template>
                  </web-form-item-component>
                </template>
              </web-form-component>
            </template>
          </el-tab-pane>
          <el-tab-pane name="Kmfyug" label="权属信息">
            <template v-if="tabs1ActiveName === 'Kmfyug'">
              <!-- 表单组件 -->
              <web-form-component
                id="form_2"
                class="form_2 form-render-box"
                ref="form_2"
                :modelOption="modelOption"
              >
                <template v-slot="{ formDisabled, formReadonly }">
                  <web-form-item-component
                    ref="input_6"
                    id="input_6"
                    class="input_6"
                    label-width="140px"
                    label="宅基地面积"
                    prop="input_6"
                    required
                    :formDisabled="formDisabled"
                    :formReadonly="formReadonly"
                    :rules="[
                      {
                        trigger: ['blur', 'change'],
                        message: '请输入宅基地面积',
                        required: true,
                      },
                    ]"
                  >
                    <template v-slot="{ formItemDisabled, formItemReadonly }">
                      <input-component
                        :formItemReadonly="formItemReadonly"
                        :formItemDisabled="formItemDisabled"
                        placeholder="请输入宅基地面积(㎡)"
                        v-model="modelOption.input_6"
                      />
                    </template>
                  </web-form-item-component>
                  <web-form-item-component
                    ref="input_7"
                    id="input_7"
                    class="input_7"
                    label-width="140px"
                    label="建筑面积"
                    prop="input_7"
                    :formDisabled="formDisabled"
                    :formReadonly="formReadonly"
                  >
                    <template v-slot="{ formItemDisabled, formItemReadonly }">
                      <input-component
                        :formItemReadonly="formItemReadonly"
                        :formItemDisabled="formItemDisabled"
                        placeholder="请输入建筑面积(㎡)"
                        v-model="modelOption.input_7"
                      />
                    </template>
                  </web-form-item-component>
                  <web-form-item-component
                    ref="textarea_1"
                    id="textarea_1"
                    class="textarea_1"
                    label-width="140px"
                    label="四至范围"
                    prop="textarea_1"
                    required
                    :formDisabled="formDisabled"
                    :formReadonly="formReadonly"
                    :rules="[
                      {
                        trigger: ['blur', 'change'],
                        message: '请输入四至范围',
                        required: true,
                      },
                    ]"
                  >
                    <template v-slot="{ formItemDisabled, formItemReadonly }">
                      <textarea-component
                        :formItemReadonly="formItemReadonly"
                        :formItemDisabled="formItemDisabled"
                        placeholder="请输入东南西北四至范围描述"
                        v-model="modelOption.textarea_1"
                      />
                    </template>
                  </web-form-item-component>
                  <web-form-item-component
                    ref="select_6"
                    id="select_6"
                    class="select_6"
                    label-width="140px"
                    label="使用性质"
                    prop="select_6"
                    :formDisabled="formDisabled"
                    :formReadonly="formReadonly"
                  >
                    <template v-slot="{ formItemDisabled, formItemReadonly }">
                      <select-component
                        style="width: 100%"
                        :formItemReadonly="formItemReadonly"
                        :formItemDisabled="formItemDisabled"
                        placeholder="请选择使用性质"
                        :compReadonly="false"
                        v-model="modelOption.select_6"
                        :optionItem="select6OptionItemsList"
                      />
                    </template>
                  </web-form-item-component>
                  <web-form-item-component
                    ref="select_7"
                    id="select_7"
                    class="select_7"
                    label-width="140px"
                    label="房屋结构"
                    prop="select_7"
                    :formDisabled="formDisabled"
                    :formReadonly="formReadonly"
                  >
                    <template v-slot="{ formItemDisabled, formItemReadonly }">
                      <select-component
                        style="width: 100%"
                        :formItemReadonly="formItemReadonly"
                        :formItemDisabled="formItemDisabled"
                        placeholder="请选择房屋结构"
                        :compReadonly="false"
                        v-model="modelOption.select_7"
                        :optionItem="select7OptionItemsList"
                      />
                    </template>
                  </web-form-item-component>
                </template>
              </web-form-component>
            </template>
          </el-tab-pane>
          <el-tab-pane name="Okrija" label="审批信息">
            <template v-if="tabs1ActiveName === 'Okrija'">
              <!-- 表单组件 -->
              <web-form-component
                id="form_3"
                class="form_3 form-render-box"
                ref="form_3"
                :modelOption="modelOption"
              >
                <template v-slot="{ formDisabled, formReadonly }">
                  <web-form-item-component
                    ref="date_picker_1"
                    id="date_picker_1"
                    class="date_picker_1"
                    label-width="130px"
                    label="审批日期"
                    prop="date_picker_1"
                    :formDisabled="formDisabled"
                    :formReadonly="formReadonly"
                  >
                    <template v-slot="{ formItemDisabled, formItemReadonly }">
                      <date-picker-component
                        style="width: 100%"
                        :formItemReadonly="formItemReadonly"
                        :formItemDisabled="formItemDisabled"
                        placeholder="请选择审批日期"
                        :editable="true"
                        v-model="modelOption.date_picker_1"
                      />
                    </template>
                  </web-form-item-component>
                  <web-form-item-component
                    ref="input_8"
                    id="input_8"
                    class="input_8"
                    label-width="130px"
                    label="审批文号"
                    prop="input_8"
                    :formDisabled="formDisabled"
                    :formReadonly="formReadonly"
                  >
                    <template v-slot="{ formItemDisabled, formItemReadonly }">
                      <input-component
                        :formItemReadonly="formItemReadonly"
                        :formItemDisabled="formItemDisabled"
                        placeholder="请输入审批文号"
                        v-model="modelOption.input_8"
                      />
                    </template>
                  </web-form-item-component>
                  <web-form-item-component
                    ref="input_9"
                    id="input_9"
                    class="input_9"
                    label-width="130px"
                    label="审批机关"
                    prop="input_9"
                    :formDisabled="formDisabled"
                    :formReadonly="formReadonly"
                  >
                    <template v-slot="{ formItemDisabled, formItemReadonly }">
                      <input-component
                        :formItemReadonly="formItemReadonly"
                        :formItemDisabled="formItemDisabled"
                        placeholder="请输入审批机关"
                        v-model="modelOption.input_9"
                      />
                    </template>
                  </web-form-item-component>
                  <web-form-item-component
                    ref="date_picker_2"
                    id="date_picker_2"
                    class="date_picker_2"
                    label-width="130px"
                    label="发证日期"
                    prop="date_picker_2"
                    :formDisabled="formDisabled"
                    :formReadonly="formReadonly"
                  >
                    <template v-slot="{ formItemDisabled, formItemReadonly }">
                      <date-picker-component
                        style="width: 100%"
                        :formItemReadonly="formItemReadonly"
                        :formItemDisabled="formItemDisabled"
                        placeholder="请选择发证日期"
                        :editable="true"
                        v-model="modelOption.date_picker_2"
                      />
                    </template>
                  </web-form-item-component>
                  <web-form-item-component
                    ref="textarea_2"
                    id="textarea_2"
                    class="textarea_2"
                    label-width="130px"
                    label="备注说明"
                    prop="textarea_2"
                    :formDisabled="formDisabled"
                    :formReadonly="formReadonly"
                  >
                    <template v-slot="{ formItemDisabled, formItemReadonly }">
                      <textarea-component
                        :formItemReadonly="formItemReadonly"
                        :formItemDisabled="formItemDisabled"
                        placeholder="请输入备注说明"
                        v-model="modelOption.textarea_2"
                      />
                    </template>
                  </web-form-item-component>
                </template>
              </web-form-component>
            </template>
          </el-tab-pane>
          <el-tab-pane name="Nurkec" label="附件上传">
            <template v-if="tabs1ActiveName === 'Nurkec'">
              <!-- 表单组件 -->
              <web-form-component
                id="form_4"
                class="form_4 form-render-box"
                ref="form_4"
                :modelOption="modelOption"
              >
                <template v-slot="{ formDisabled, formReadonly }">
                  <web-form-item-component
                    ref="file_upload_1"
                    id="file_upload_1"
                    class="file_upload_1"
                    label-width="130px"
                    label="审批文件"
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
                    ref="file_upload_2"
                    id="file_upload_2"
                    class="file_upload_2"
                    label-width="130px"
                    label="现状照片"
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
                    label-width="130px"
                    label="其他附件"
                    prop="file_upload_3"
                    :formDisabled="formDisabled"
                    :formReadonly="formReadonly"
                  >
                    <template v-slot="{ formItemDisabled, formItemReadonly }">
                      <file-button-upload-component
                        :formItemReadonly="formItemReadonly"
                        :formItemDisabled="formItemDisabled"
                        buttonType="primary"
                        :plain="true"
                        :limitTypeArray="[]"
                        v-model:staticFiles="modelOption.file_upload_3"
                      />
                    </template>
                  </web-form-item-component>
                </template>
              </web-form-component>
            </template>
          </el-tab-pane>
        </el-tabs>
      </dialog-component>
      <drawer-component
        id="drawer_1"
        class="drawer_1"
        :wrapperClosable="true"
        title="宅基地档案详情"
        sizeData="50"
        sizeUnit="%"
        :confirmButtonVisible="false"
        cancelButtonText="关闭"
        v-model:drawVisible="drawer1Flag"
      >
        <normal-component id="normal_2" ref="normal_2" class="normal_2">
          <descriptions-component
            id="descriptions_1"
            class="descriptions_1"
            title="基础信息"
            :column="2"
            :descriptionsItem="descriptions1DescriptionsItem"
            :descriptionsData="descriptions1DescriptionsData"
          />
          <descriptions-component
            id="descriptions_2"
            class="descriptions_2"
            title="权属信息"
            :column="2"
            :descriptionsItem="descriptions2DescriptionsItem"
            :descriptionsData="descriptions2DescriptionsData"
          />
          <descriptions-component
            id="descriptions_3"
            class="descriptions_3"
            title="审批信息"
            :column="2"
            :descriptionsItem="descriptions3DescriptionsItem"
            :descriptionsData="descriptions3DescriptionsData"
          />
          <normal-component id="normal_3" ref="normal_3" class="normal_3">
            <text-component
              id="text_14"
              ref="text_14"
              class="text_14"
              text="历史变更记录"
            />
            <!-- 高级表格 -->
            <div id="table_2" class="table_2 table-render-box">
              <el-table
                class="custom-table-default"
                highlight-current-row
                :data="table2List"
                :tooltip-options="{
                  'popper-class':
                    'custom-table-tool-tips-default table-tool-tips',
                }"
                :style="{ '--lineHeight': '23px' }"
                @select="table2Select"
                @select-all="table2SelectAll"
                :stripe="true"
                :border="true"
                max-height="300"
              >
                <!-- 表格列 -->
                <el-table-column
                  prop="changeDate"
                  label="变更时间"
                  width=""
                  minWidth="120"
                  align="center"
                  :fixed="false"
                  :show-overflow-tooltip="true"
                >
                </el-table-column>
                <el-table-column
                  prop="changeType"
                  label="变更类型"
                  width=""
                  minWidth="100"
                  align="center"
                  :fixed="false"
                  :show-overflow-tooltip="true"
                >
                </el-table-column>
                <el-table-column
                  prop="changeReason"
                  label="变更原因"
                  width=""
                  minWidth="200"
                  align="center"
                  :fixed="false"
                  :show-overflow-tooltip="true"
                >
                </el-table-column>
                <el-table-column
                  prop="operator"
                  label="经办人"
                  width=""
                  minWidth="100"
                  align="center"
                  :fixed="false"
                  :show-overflow-tooltip="true"
                >
                </el-table-column>
              </el-table>
            </div>
          </normal-component>
          <normal-component id="normal_4" ref="normal_4" class="normal_4">
            <text-component
              id="text_15"
              ref="text_15"
              class="text_15"
              text="地图位置"
            />
            <map-component
              id="map_1"
              class="map_1"
              ref="map_1"
              :mapAttribute="map1Mapattribute"
              :baseLayer="map1BaseLayer"
            />
          </normal-component>
        </normal-component>
      </drawer-component>
      <tool-tip-dialog-component
        id="tool_tip_dialog_1"
        ref="tool_tip_dialog_1"
        class="tool_tip_dialog_1"
        width="400px"
        title="删除确认"
        confirmButtonText="确认删除"
        confirmButtonType="danger"
        dialogText="删除后档案信息将无法恢复，是否确认删除？"
        v-model:dialogVisible="toolTipDialog1Flag"
      />
      <dialog-component
        id="dialog_2"
        class="dialog_2"
        width="1000px"
        title="宅基地空间定位"
        :confirmButtonVisible="false"
        cancelButtonText="关闭"
        v-model:dialogVisible="dialog2Flag"
      >
        <map-component
          id="map_2"
          class="map_2"
          ref="map_2"
          :mapAttribute="map2Mapattribute"
          :baseLayer="map2BaseLayer"
        />
      </dialog-component>
    </flex-component>
  </div>
</template>
<script>
import mixin from "./homesteadArchive";
import mixinConfig from "./homesteadArchiveConfig";
export default {
  mixins: [mixin, mixinConfig],
  name: "homesteadArchive",
  components: {},
  data() {
    return {
      modelOption: {
        input_9: "",
        date_picker_2: "",
        date_picker_1: "",
        input_5: "",
        input_6: "",
        input_7: "",
        input_8: "",
        select_2: "",
        select_1: "",
        textarea_1: "",
        textarea_2: "",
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
      dialog2Flag: false,
      map2BaseLayer: {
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
      map2Mapattribute: {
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
      toolTipDialog1Flag: false,
      drawer1Flag: false,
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
      table2List: [
        {
          changeReason: "新增附属建筑",
          changeType: "面积变更",
          operator: "李管理员",
          changeDate: "2024-01-15",
          id: "IcAxmL",
        },
        {
          changeReason: "身份证号更新",
          changeType: "信息修正",
          operator: "王审核员",
          changeDate: "2023-12-10",
          id: "VADxoy",
        },
        {
          changeReason: "继承",
          changeType: "权属变更",
          operator: "张经办人",
          changeDate: "2023-08-20",
          id: "LojkDO",
        },
      ],
      table2TableRow: {},
      table2PageNumber: 1,
      table2PageSize: 0,
      table2Total: 3,
      table2Selected: [],
      table2SortField: "",
      table2SortType: "",
      descriptions3DescriptionsData: {
        ShenPiJiGuan3: "东方镇人民政府",
        FaZhengRiQi4: "2023-07-20",
        BeiZhuShuoMing5: "符合一户一宅政策，已完成审批登记",
        ShenPiWenHao2: "东农审字[2023]第058号",
        ShenPiRiQi1: "2023-06-15",
      },
      descriptions2DescriptionsData: {
        JianZhuMianJi2: "120㎡",
        FangWuJieGou4: "砖混结构",
        ZhaiJiDiMianJi1: "150㎡",
        SiZhiFanWei5:
          "东至张四家西墙，南至村道，西至李五家东墙，北至王六家南墙",
        ShiYongXingZhi3: "自住",
      },
      descriptions1DescriptionsData: {
        SuoShuCunZu7: "东方村一组",
        LianXiDianHua4: "13812345678",
        ShenFenZhengHao3: "420121199001011234",
        SuoShuXiangZhen6: "东方镇",
        HuZhuXingMing2: "张三",
        JiaTingRenKou5: "4人",
        ZhaiJiDiBianHao1: "420121202500001",
      },
      dialog1Flag: false,
      tabs1ActiveName: "Gcarse",
      table1List: [
        {
          approvalDate: "2023-06-15",
          idCard: "420121199001011234",
          landArea: "150",
          archiveCode: "420121202500001",
          buildArea: "120",
          ownerName: "张三",
          id: "DrOhwo",
          village: "东方镇东方村一组",
          status: "registered",
        },
        {
          approvalDate: "2023-08-20",
          idCard: "420121198505052345",
          landArea: "180",
          archiveCode: "420121202500002",
          buildArea: "145",
          ownerName: "李四",
          id: "PmjvxH",
          village: "东方镇东方村二组",
          status: "registered",
        },
        {
          approvalDate: "2024-01-10",
          idCard: "420121199208083456",
          landArea: "160",
          archiveCode: "420121202500003",
          buildArea: "130",
          ownerName: "王五",
          id: "PMnliF",
          village: "西湖镇西湖村一组",
          status: "incomplete",
        },
        {
          approvalDate: "2024-03-15",
          idCard: "420121198803154567",
          landArea: "170",
          archiveCode: "420121202500004",
          buildArea: "140",
          ownerName: "赵六",
          id: "JLhNfA",
          village: "南山镇南山村三组",
          status: "changing",
        },
        {
          approvalDate: "2023-11-05",
          idCard: "420121199510205678",
          landArea: "155",
          archiveCode: "420121202500005",
          buildArea: "125",
          ownerName: "孙七",
          id: "wRCimu",
          village: "北河镇北河村二组",
          status: "registered",
        },
        {
          approvalDate: "2024-02-28",
          idCard: "420121199007116789",
          landArea: "165",
          archiveCode: "420121202500006",
          buildArea: "135",
          ownerName: "周八",
          id: "IrCJDs",
          village: "东方镇东方村一组",
          status: "incomplete",
        },
        {
          approvalDate: "2023-09-18",
          idCard: "420121198612227890",
          landArea: "175",
          archiveCode: "420121202500007",
          buildArea: "150",
          ownerName: "吴九",
          id: "agMPDl",
          village: "西湖镇西湖村二组",
          status: "registered",
        },
        {
          approvalDate: "2024-04-22",
          idCard: "420121199404038901",
          landArea: "145",
          archiveCode: "420121202500008",
          buildArea: "115",
          ownerName: "郑十",
          id: "NGovQE",
          village: "南山镇南山村一组",
          status: "changing",
        },
        {
          approvalDate: "2023-07-30",
          idCard: "420121199109149012",
          landArea: "185",
          archiveCode: "420121202500009",
          buildArea: "155",
          ownerName: "陈一",
          id: "oDtjSL",
          village: "北河镇北河村三组",
          status: "registered",
        },
        {
          approvalDate: "2024-05-12",
          idCard: "420121198806250123",
          landArea: "158",
          archiveCode: "420121202500010",
          buildArea: "128",
          ownerName: "刘二",
          id: "IiFEVr",
          village: "东方镇东方村二组",
          status: "incomplete",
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
              tagName: "已登记",
              textColor: "",
              textFontSize: "",
              tagSize: "default",
              tagType: "success",
              text: "",
              value: "registered",
            },
            {
              insertType: "before",
              icon: "",
              tagName: "待完善",
              textColor: "",
              textFontSize: "",
              tagSize: "default",
              tagType: "warning",
              text: "",
              value: "incomplete",
            },
            {
              insertType: "before",
              icon: "",
              tagName: "变更中",
              textColor: "",
              textFontSize: "",
              tagSize: "default",
              tagType: "info",
              text: "",
              value: "changing",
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

    table2Select(eventParam) {
      this.table2Selected.length = 0;
      eventParam.forEach((item) => {
        this.table2Selected.push(item);
      });
    },

    table2SelectAll(eventParam) {
      this.table2Selected.length = 0;
      eventParam.forEach((item) => {
        this.table2Selected.push(item);
      });
    },

    table2Mounted() {},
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
        .text_16 {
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
          .input_1 {
            width: 300px;
            box-sizing: border-box;
          }
          .button_1 {
            box-sizing: border-box;
            margin-left: 10px;
          }
          .button_2 {
            box-sizing: border-box;
            margin-left: 10px;
          }
        }
      }
      .flex_5 {
        padding: 20px 0px 20px 0px;
        border-radius: 10px;
        flex-wrap: nowrap;
        gap: 20px;
        display: flex;
        width: 100%;
        box-sizing: border-box;
        justify-content: flex-start;
        height: 170px;
        .flex_6 {
          padding: 20px;
          border-radius: 10px;
          flex-wrap: nowrap;
          flex: 1;
          flex-direction: column;
          background: linear-gradient(to bottom, #f2f9fe, #e6f4fe);
          display: flex;
          box-sizing: border-box;
          justify-content: space-between;
          .flex_7 {
            box-sizing: border-box;
            align-items: flex-start;
            flex-wrap: nowrap;
            justify-content: space-between;
            display: flex;
            .flex_8 {
              box-sizing: border-box;
              flex-wrap: nowrap;
              flex-direction: column;
              justify-content: flex-start;
              display: flex;
              .text_2 {
                margin: 0px 0px 10px 0px;
                color: #606266;
                display: flex;
                font-size: 14px;
                box-sizing: border-box;
                margin-bottom: 10px;
              }
              .text_3 {
                font-size: 28px;
                box-sizing: border-box;
                color: #303133;
                font-weight: bold;
                display: flex;
              }
            }
            .image_1 {
              width: 50px;
              box-sizing: border-box;
              height: 50px;
            }
          }
          .text_4 {
            font-size: 12px;
            box-sizing: border-box;
            color: #909399;
            display: flex;
          }
        }
        .flex_9 {
          padding: 20px;
          border-radius: 10px;
          flex-wrap: nowrap;
          flex: 1;
          flex-direction: column;
          background: linear-gradient(to bottom, #f4fef2, #e7feee);
          display: flex;
          box-sizing: border-box;
          justify-content: space-between;
          .flex_10 {
            box-sizing: border-box;
            align-items: flex-start;
            flex-wrap: nowrap;
            justify-content: space-between;
            display: flex;
            .flex_11 {
              box-sizing: border-box;
              flex-wrap: nowrap;
              flex-direction: column;
              justify-content: flex-start;
              display: flex;
              .text_5 {
                margin: 0px 0px 10px 0px;
                color: #606266;
                display: flex;
                font-size: 14px;
                box-sizing: border-box;
                margin-bottom: 10px;
              }
              .text_6 {
                font-size: 28px;
                box-sizing: border-box;
                color: #303133;
                font-weight: bold;
                display: flex;
              }
            }
            .image_2 {
              width: 50px;
              box-sizing: border-box;
              height: 50px;
            }
          }
          .text_7 {
            font-size: 12px;
            box-sizing: border-box;
            color: #909399;
            display: flex;
          }
        }
        .flex_12 {
          padding: 20px;
          border-radius: 10px;
          flex-wrap: nowrap;
          flex: 1;
          flex-direction: column;
          background: linear-gradient(to bottom, #f6f6ff, #ededff);
          display: flex;
          box-sizing: border-box;
          justify-content: space-between;
          .flex_13 {
            box-sizing: border-box;
            align-items: flex-start;
            flex-wrap: nowrap;
            justify-content: space-between;
            display: flex;
            .flex_14 {
              box-sizing: border-box;
              flex-wrap: nowrap;
              flex-direction: column;
              justify-content: flex-start;
              display: flex;
              .text_8 {
                margin: 0px 0px 10px 0px;
                color: #606266;
                display: flex;
                font-size: 14px;
                box-sizing: border-box;
                margin-bottom: 10px;
              }
              .text_9 {
                font-size: 28px;
                box-sizing: border-box;
                color: #303133;
                font-weight: bold;
                display: flex;
              }
            }
            .image_3 {
              width: 50px;
              box-sizing: border-box;
              height: 50px;
            }
          }
          .text_10 {
            font-size: 12px;
            box-sizing: border-box;
            color: #909399;
            display: flex;
          }
        }
        .flex_15 {
          padding: 20px;
          border-radius: 10px;
          flex-wrap: nowrap;
          flex: 1;
          flex-direction: column;
          background: linear-gradient(to bottom, #f8fafc, #f1f5f9);
          display: flex;
          box-sizing: border-box;
          justify-content: space-between;
          .flex_16 {
            box-sizing: border-box;
            align-items: flex-start;
            flex-wrap: nowrap;
            justify-content: space-between;
            display: flex;
            .flex_17 {
              box-sizing: border-box;
              flex-wrap: nowrap;
              flex-direction: column;
              justify-content: flex-start;
              display: flex;
              .text_11 {
                margin: 0px 0px 10px 0px;
                color: #606266;
                display: flex;
                font-size: 14px;
                box-sizing: border-box;
                margin-bottom: 10px;
              }
              .text_12 {
                font-size: 28px;
                box-sizing: border-box;
                color: #303133;
                font-weight: bold;
                display: flex;
              }
            }
            .image_4 {
              width: 50px;
              box-sizing: border-box;
              height: 50px;
            }
          }
          .text_13 {
            font-size: 12px;
            box-sizing: border-box;
            color: #909399;
            display: flex;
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
          .select_2 {
            box-sizing: border-box;
          }
          .select_3 {
            box-sizing: border-box;
          }
        }
        .table_1 {
          width: 100%;
          padding: 0px 0px 0px 0px;
          box-sizing: border-box;
        }
      }
    }
    .tool_tip_dialog_1 {
      width: 400px;
      box-sizing: border-box;
    }
  }
}
.dialog_1 {
  width: 900px;
  box-sizing: border-box;
  .tabs_1 {
    box-sizing: border-box;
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
        width: 50%;
        box-sizing: border-box;
      }
      .select_4 {
        width: 50%;
        box-sizing: border-box;
      }
      .select_5 {
        width: 50%;
        box-sizing: border-box;
      }
    }
    .form_2 {
      box-sizing: border-box;
      .input_6 {
        width: 50%;
        box-sizing: border-box;
      }
      .input_7 {
        width: 50%;
        box-sizing: border-box;
      }
      .textarea_1 {
        width: 100%;
        box-sizing: border-box;
      }
      .select_6 {
        width: 50%;
        box-sizing: border-box;
      }
      .select_7 {
        width: 50%;
        box-sizing: border-box;
      }
    }
    .form_3 {
      box-sizing: border-box;
      .date_picker_1 {
        width: 50%;
        box-sizing: border-box;
      }
      .input_8 {
        width: 50%;
        box-sizing: border-box;
      }
      .input_9 {
        width: 50%;
        box-sizing: border-box;
      }
      .date_picker_2 {
        width: 50%;
        box-sizing: border-box;
      }
      .textarea_2 {
        width: 100%;
        box-sizing: border-box;
      }
    }
    .form_4 {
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
}
.drawer_1 {
  box-sizing: border-box;
  .normal_2 {
    padding: 20px;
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
    .descriptions_3 {
      padding: 0px 0px 0px 0px;
      margin: 20px 0px 0px 0px;
      box-sizing: border-box;
      margin-top: 20px;
    }
    .normal_3 {
      margin: 20px 0px 0px 0px;
      box-sizing: border-box;
      margin-top: 20px;
      .text_14 {
        font-size: 16px;
        box-sizing: border-box;
        color: #303133;
        font-weight: bold;
        display: flex;
      }
      .table_2 {
        padding: 0px 0px 0px 0px;
        margin: 10px 0px 0px 0px;
        box-sizing: border-box;
        margin-top: 10px;
      }
    }
    .normal_4 {
      margin: 20px 0px 0px 0px;
      box-sizing: border-box;
      margin-top: 20px;
      .text_15 {
        font-size: 16px;
        box-sizing: border-box;
        color: #303133;
        font-weight: bold;
        display: flex;
      }
      .map_1 {
        margin: 10px 0px 0px 0px;
        width: 100%;
        box-sizing: border-box;
        position: relative;
        margin-top: 10px;
        height: 400px;
      }
    }
  }
}
.dialog_2 {
  width: 1000px;
  box-sizing: border-box;
  .map_2 {
    width: 100%;
    box-sizing: border-box;
    position: relative;
    height: 600px;
  }
}
</style>
