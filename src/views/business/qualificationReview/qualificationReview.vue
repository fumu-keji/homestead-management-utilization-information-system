<template>
  <div id="page_1" class="page_1">
    <normal-component id="normal_1" ref="normal_1" class="normal_1">
      <flex-component id="flex_8" ref="flex_8" class="flex_8">
        <text-component
          id="text_15"
          ref="text_15"
          class="text_15"
          text="资格审查管理"
        />
        <text-component
          id="text_16"
          ref="text_16"
          class="text_16"
          text="落实'一户一宅'政策，提供宅基地申请资格自动审查与人工复核功能"
        />
      </flex-component>
      <flex-component id="flex_1" ref="flex_1" class="flex_1">
        <flex-component id="flex_2" ref="flex_2" class="flex_2">
          <image-component
            id="image_1"
            ref="image_1"
            class="image_1"
            fit=""
            src="8293837581582374.png"
          />
          <normal-component id="normal_3" ref="normal_3" class="normal_3">
            <text-component
              id="text_2"
              ref="text_2"
              class="text_2"
              text="今日审查数"
            />
            <text-component
              id="text_3"
              ref="text_3"
              class="text_3"
              text="156"
            />
          </normal-component>
        </flex-component>
        <flex-component id="flex_3" ref="flex_3" class="flex_3">
          <image-component
            id="image_2"
            ref="image_2"
            class="image_2"
            fit=""
            src="8293837839532070.png"
          />
          <normal-component id="normal_4" ref="normal_4" class="normal_4">
            <text-component
              id="text_4"
              ref="text_4"
              class="text_4"
              text="通过率"
            />
            <text-component
              id="text_5"
              ref="text_5"
              class="text_5"
              text="78.5%"
            />
          </normal-component>
        </flex-component>
        <flex-component id="flex_4" ref="flex_4" class="flex_4">
          <image-component
            id="image_3"
            ref="image_3"
            class="image_3"
            fit=""
            src="8293837581582374.png"
          />
          <normal-component id="normal_5" ref="normal_5" class="normal_5">
            <text-component
              id="text_6"
              ref="text_6"
              class="text_6"
              text="待复核数"
            />
            <text-component id="text_7" ref="text_7" class="text_7" text="23" />
          </normal-component>
        </flex-component>
        <flex-component id="flex_5" ref="flex_5" class="flex_5">
          <image-component
            id="image_4"
            ref="image_4"
            class="image_4"
            fit=""
            src="8293837839532070.png"
          />
          <normal-component id="normal_6" ref="normal_6" class="normal_6">
            <text-component
              id="text_8"
              ref="text_8"
              class="text_8"
              text="黑名单数量"
            />
            <text-component id="text_9" ref="text_9" class="text_9" text="8" />
          </normal-component>
        </flex-component>
      </flex-component>
      <card-component
        id="card_2"
        class="card_2"
        shadow="always"
        title="快速审查入口"
        headerColor="#000"
        :headerShow="true"
      >
        <flex-component id="flex_6" ref="flex_6" class="flex_6">
          <text-component
            id="text_10"
            ref="text_10"
            class="text_10"
            text="身份证号："
          />
          <input-component
            ref="input_1"
            id="input_1"
            class="input_1"
            placeholder="请输入身份证号码"
            v-model="modelOption.input_1"
          />
          <button-component
            id="button_1"
            ref="button_1"
            class="button_1"
            icon="Search"
            buttonText="立即审查"
          />
        </flex-component>
      </card-component>
      <div id="search_1" class="search_1 search-render-box">
        <div class="search-item search-item-default">
          <span class="search-label" style="width: 80px"> 审查结果 </span>
          <select-component
            ref="select_1"
            id="select_1"
            class="select_1"
            style="width: 200px"
            placeholder="请选择审查结果"
            :compReadonly="false"
            v-model="modelOption.select_1"
            :optionItem="select1OptionItemsList"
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
        <div class="search-item search-item-default">
          <span class="search-label" style="width: 80px"> 所属村组 </span>
          <select-component
            ref="select_2"
            id="select_2"
            class="select_2"
            style="width: 200px"
            placeholder="请选择所属村组"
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
      <card-component
        id="card_3"
        class="card_3"
        shadow="always"
        title="审查记录列表"
        headerColor="#000"
        :headerShow="true"
      >
        <normal-component id="normal_7" ref="normal_7" class="normal_7">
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
                prop="checkTime"
                label="审查时间"
                width=""
                minWidth="160"
                align="center"
                :fixed="false"
                :show-overflow-tooltip="true"
              >
              </el-table-column>
              <el-table-column
                prop="applicantName"
                label="申请人姓名"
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
                minWidth="120"
                align="center"
                :fixed="false"
                :show-overflow-tooltip="true"
              >
              </el-table-column>
              <el-table-column
                prop="result"
                label="审查结果"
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
                    :configObject="table1CustomData.result.configData"
                    :filterArray="table1CustomData.result.filterData"
                    :columnValue="scope.row.result"
                  />
                </template>
              </el-table-column>
              <el-table-column
                prop="rejectReason"
                label="不符合原因"
                width=""
                minWidth="180"
                align="center"
                :fixed="false"
                :show-overflow-tooltip="true"
              >
              </el-table-column>
              <el-table-column
                prop="reviewStatus"
                label="复核状态"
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
                    :configObject="table1CustomData.reviewStatus.configData"
                    :filterArray="table1CustomData.reviewStatus.filterData"
                    :columnValue="scope.row.reviewStatus"
                  />
                </template>
              </el-table-column>
              <!-- 操作列 -->
              <el-table-column
                label="操作"
                type="operateButton"
                width="380"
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
                      buttonText="查看详情"
                    />
                    <button-component
                      icon=""
                      type="success"
                      :style="{ 'margin-left': '10px' }"
                      plain
                      compSize="default"
                      buttonText="人工复核"
                    />
                    <button-component
                      icon=""
                      type="warning"
                      :style="{ 'margin-left': '10px' }"
                      plain
                      compSize="default"
                      buttonText="特殊标注"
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
      </card-component>
      <dialog-component
        id="dialog_1"
        class="dialog_1"
        width="700px"
        title="人工复核"
        confirmButtonText="提交复核"
        v-model:dialogVisible="dialog1Flag"
      >
        <normal-component id="normal_8" ref="normal_8" class="normal_8">
          <descriptions-component
            id="descriptions_1"
            class="descriptions_1"
            title="系统审查结果"
            :column="2"
            :descriptionsItem="descriptions1DescriptionsItem"
            :descriptionsData="descriptions1DescriptionsData"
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
                ref="radio_1"
                id="radio_1"
                class="radio_1"
                label-width="140px"
                label="复核结论"
                prop="radio_1"
                required
                :formDisabled="formDisabled"
                :formReadonly="formReadonly"
                :rules="[
                  {
                    trigger: ['blur', 'change'],
                    message: '请选择复核结论',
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
                ref="textarea_1"
                id="textarea_1"
                class="textarea_1"
                label-width="140px"
                label="复核意见"
                prop="textarea_1"
                required
                :formDisabled="formDisabled"
                :formReadonly="formReadonly"
                :rules="[
                  {
                    trigger: ['blur', 'change'],
                    message: '请填写复核意见',
                    required: true,
                  },
                ]"
              >
                <template v-slot="{ formItemDisabled, formItemReadonly }">
                  <textarea-component
                    :formItemReadonly="formItemReadonly"
                    :formItemDisabled="formItemDisabled"
                    placeholder="请详细说明复核理由"
                    rows="4"
                    v-model="modelOption.textarea_1"
                  />
                </template>
              </web-form-item-component>
              <web-form-item-component
                ref="file_upload_1"
                id="file_upload_1"
                class="file_upload_1"
                label-width="140px"
                label="证明材料"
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
            </template>
          </web-form-component>
        </normal-component>
      </dialog-component>
      <dialog-component
        id="dialog_2"
        class="dialog_2"
        width="700px"
        title="特殊情况标注"
        confirmButtonText="确定标注"
        v-model:dialogVisible="dialog2Flag"
      >
        <normal-component id="normal_9" ref="normal_9" class="normal_9">
          <!-- 表单组件 -->
          <web-form-component
            id="form_2"
            class="form_2 form-render-box"
            ref="form_2"
            :modelOption="modelOption"
          >
            <template v-slot="{ formDisabled, formReadonly }">
              <web-form-item-component
                ref="select_3"
                id="select_3"
                class="select_3"
                label-width="140px"
                label="特殊情况类型"
                prop="select_3"
                required
                :formDisabled="formDisabled"
                :formReadonly="formReadonly"
                :rules="[
                  {
                    trigger: ['blur', 'change'],
                    message: '请选择特殊情况类型',
                    required: true,
                  },
                ]"
              >
                <template v-slot="{ formItemDisabled, formItemReadonly }">
                  <select-component
                    style="width: 100%"
                    :formItemReadonly="formItemReadonly"
                    :formItemDisabled="formItemDisabled"
                    placeholder="请选择特殊情况类型"
                    :compReadonly="false"
                    v-model="modelOption.select_3"
                    :optionItem="select3OptionItemsList"
                  />
                </template>
              </web-form-item-component>
              <web-form-item-component
                ref="textarea_2"
                id="textarea_2"
                class="textarea_2"
                label-width="140px"
                label="说明理由"
                prop="textarea_2"
                required
                :formDisabled="formDisabled"
                :formReadonly="formReadonly"
                :rules="[
                  {
                    trigger: ['blur', 'change'],
                    message: '请填写说明理由',
                    required: true,
                  },
                ]"
              >
                <template v-slot="{ formItemDisabled, formItemReadonly }">
                  <textarea-component
                    :formItemReadonly="formItemReadonly"
                    :formItemDisabled="formItemDisabled"
                    placeholder="请详细说明特殊情况及处理依据"
                    rows="4"
                    v-model="modelOption.textarea_2"
                  />
                </template>
              </web-form-item-component>
              <web-form-item-component
                ref="file_upload_2"
                id="file_upload_2"
                class="file_upload_2"
                label-width="140px"
                label="证明文件"
                prop="file_upload_2"
                required
                :formDisabled="formDisabled"
                :formReadonly="formReadonly"
                :rules="[
                  {
                    trigger: ['blur', 'change'],
                    message: '请上传证明文件',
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
            </template>
          </web-form-component>
        </normal-component>
      </dialog-component>
      <dialog-component
        id="dialog_3"
        class="dialog_3"
        width="900px"
        title="黑名单管理"
        :confirmButtonVisible="false"
        cancelButtonText="关闭"
        v-model:dialogVisible="dialog3Flag"
      >
        <normal-component id="normal_10" ref="normal_10" class="normal_10">
          <flex-component id="flex_7" ref="flex_7" class="flex_7">
            <button-component
              id="button_2"
              ref="button_2"
              class="button_2"
              icon="Plus"
              buttonText="添加黑名单"
            />
          </flex-component>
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
              max-height="400"
            >
              <!-- 表格列 -->
              <el-table-column
                prop="name"
                label="姓名"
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
                minWidth="120"
                align="center"
                :fixed="false"
                :show-overflow-tooltip="true"
              >
              </el-table-column>
              <el-table-column
                prop="violationReason"
                label="违规事由"
                width=""
                minWidth="200"
                align="center"
                :fixed="false"
                :show-overflow-tooltip="true"
              >
              </el-table-column>
              <el-table-column
                prop="handleResult"
                label="处理结果"
                width=""
                minWidth="150"
                align="center"
                :fixed="false"
                :show-overflow-tooltip="true"
              >
              </el-table-column>
              <el-table-column
                prop="addTime"
                label="添加时间"
                width=""
                minWidth="160"
                align="center"
                :fixed="false"
                :show-overflow-tooltip="true"
              >
              </el-table-column>
              <!-- 操作列 -->
              <el-table-column
                label="操作"
                type="operateButton"
                width="186"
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
                      buttonText="编辑"
                    />
                    <button-component
                      icon=""
                      type="danger"
                      :style="{ 'margin-left': '10px' }"
                      plain
                      compSize="default"
                      buttonText="移除"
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
              :total="table2Total"
              v-model:page-size="table2PageSize"
              :page-sizes="[10, 20, 50, 100]"
              v-model:current-page="table2PageNumber"
            >
            </el-pagination>
          </div>
        </normal-component>
      </dialog-component>
      <dialog-component
        id="dialog_4"
        class="dialog_4"
        width="700px"
        title="添加黑名单"
        confirmButtonText="确定添加"
        v-model:dialogVisible="dialog4Flag"
      >
        <normal-component id="normal_11" ref="normal_11" class="normal_11">
          <!-- 表单组件 -->
          <web-form-component
            id="form_3"
            class="form_3 form-render-box"
            ref="form_3"
            :modelOption="modelOption"
          >
            <template v-slot="{ formDisabled, formReadonly }">
              <web-form-item-component
                ref="input_2"
                id="input_2"
                class="input_2"
                label-width="140px"
                label="身份证号"
                prop="input_2"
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
                    placeholder="请输入身份证号码"
                    v-model="modelOption.input_2"
                  />
                </template>
              </web-form-item-component>
              <web-form-item-component
                ref="textarea_3"
                id="textarea_3"
                class="textarea_3"
                label-width="140px"
                label="违规事由"
                prop="textarea_3"
                required
                :formDisabled="formDisabled"
                :formReadonly="formReadonly"
                :rules="[
                  {
                    trigger: ['blur', 'change'],
                    message: '请填写违规事由',
                    required: true,
                  },
                ]"
              >
                <template v-slot="{ formItemDisabled, formItemReadonly }">
                  <textarea-component
                    :formItemReadonly="formItemReadonly"
                    :formItemDisabled="formItemDisabled"
                    placeholder="请详细描述违规情况"
                    v-model="modelOption.textarea_3"
                  />
                </template>
              </web-form-item-component>
              <web-form-item-component
                ref="textarea_4"
                id="textarea_4"
                class="textarea_4"
                label-width="140px"
                label="处理结果"
                prop="textarea_4"
                required
                :formDisabled="formDisabled"
                :formReadonly="formReadonly"
                :rules="[
                  {
                    trigger: ['blur', 'change'],
                    message: '请填写处理结果',
                    required: true,
                  },
                ]"
              >
                <template v-slot="{ formItemDisabled, formItemReadonly }">
                  <textarea-component
                    :formItemReadonly="formItemReadonly"
                    :formItemDisabled="formItemDisabled"
                    placeholder="请说明处理措施和结果"
                    v-model="modelOption.textarea_4"
                  />
                </template>
              </web-form-item-component>
            </template>
          </web-form-component>
        </normal-component>
      </dialog-component>
      <dialog-component
        id="dialog_5"
        class="dialog_5"
        width="900px"
        title="审查详情"
        :confirmButtonVisible="false"
        cancelButtonText="关闭"
        v-model:dialogVisible="dialog5Flag"
      >
        <normal-component id="normal_12" ref="normal_12" class="normal_12">
          <descriptions-component
            id="descriptions_2"
            class="descriptions_2"
            title="申请人基本信息"
            :column="2"
            :descriptionsItem="descriptions2DescriptionsItem"
            :descriptionsData="descriptions2DescriptionsData"
          />
          <descriptions-component
            id="descriptions_3"
            class="descriptions_3"
            title="家庭成员信息"
            :column="1"
            :descriptionsItem="descriptions3DescriptionsItem"
            :descriptionsData="descriptions3DescriptionsData"
          />
          <descriptions-component
            id="descriptions_4"
            class="descriptions_4"
            title="现有宅基地情况"
            :column="2"
            :descriptionsItem="descriptions4DescriptionsItem"
            :descriptionsData="descriptions4DescriptionsData"
          />
          <descriptions-component
            id="descriptions_5"
            class="descriptions_5"
            title="系统审查结果"
            :column="2"
            :descriptionsItem="descriptions5DescriptionsItem"
            :descriptionsData="descriptions5DescriptionsData"
          />
          <descriptions-component
            id="descriptions_6"
            class="descriptions_6"
            title="人工复核意见"
            :column="2"
            :descriptionsItem="descriptions6DescriptionsItem"
            :descriptionsData="descriptions6DescriptionsData"
          />
        </normal-component>
      </dialog-component>
      <drawer-component
        id="drawer_1"
        class="drawer_1"
        :wrapperClosable="true"
        title="快速审查结果"
        sizeData="35"
        sizeUnit="%"
        confirmButtonType=""
        cancelButtonText="关闭"
        confirmButtonText="提交人工复核"
        v-model:drawVisible="drawer1Flag"
      >
        <normal-component id="normal_13" ref="normal_13" class="normal_13">
          <normal-component id="normal_14" ref="normal_14" class="normal_14">
            <text-component
              id="text_11"
              ref="text_11"
              class="text_11"
              text="审查结果：不符合资格"
            />
            <text-component
              id="text_12"
              ref="text_12"
              class="text_12"
              text="该申请人不符合宅基地申请资格"
            />
          </normal-component>
          <descriptions-component
            id="descriptions_7"
            class="descriptions_7"
            title="申请人信息"
            :column="1"
            :descriptionsItem="descriptions7DescriptionsItem"
            :descriptionsData="descriptions7DescriptionsData"
          />
          <descriptions-component
            id="descriptions_8"
            class="descriptions_8"
            title="判定依据"
            :column="1"
            :descriptionsItem="descriptions8DescriptionsItem"
            :descriptionsData="descriptions8DescriptionsData"
          />
          <normal-component id="normal_15" ref="normal_15" class="normal_15">
            <text-component
              id="text_13"
              ref="text_13"
              class="text_13"
              text="不符合原因："
            />
            <text-component
              id="text_14"
              ref="text_14"
              class="text_14"
              text="该家庭在红星村一组已有宅基地一处且正常使用中，不符合一户一宅政策要求"
            />
          </normal-component>
        </normal-component>
      </drawer-component>
    </normal-component>
  </div>
</template>
<script>
import mixin from "./qualificationReview";
import mixinConfig from "./qualificationReviewConfig";
export default {
  mixins: [mixin, mixinConfig],
  name: "qualificationReview",
  components: {},
  data() {
    return {
      modelOption: {
        select_2: "",
        select_1: "",
        textarea_3: "",
        textarea_4: "",
        textarea_1: "",
        textarea_2: "",
        date_range_picker_1: "",
        radio_1: "",
        file_upload_1: "[]",
        file_upload_2: "[]",
        select_3: "",
        input_1: "",
        input_2: "",
      },
      drawer1Flag: false,
      descriptions8DescriptionsData: {
        JiaTingChengYuan1: "张三、李四、张小明（共3人）",
        LiShiJiLu3: "无其他申请记录",
        XianYouZhaiJiDi2: "红星村一组32号（120㎡，使用中）",
      },
      descriptions7DescriptionsData: {
        ShenFenZhengHao2: "420102199001011234",
        XingMing1: "张三",
        SuoShuCunZu3: "红星村一组",
      },
      dialog5Flag: false,
      descriptions6DescriptionsData: {
        FuHeYiJian4:
          "经核实，该家庭确实在本村组已有宅基地一处且正常使用中，不符合再次申请条件，维持系统判定结果",
        FuHeShiJian1: "2025-01-15 16:20:10",
        FuHeRenYuan2: "王管理员",
        FuHeJieGuo3: "维持原判",
      },
      descriptions5DescriptionsData: {
        ShenChaShiJian1: "2025-01-15 14:30:25",
        PanDingYiJu3:
          "该家庭在红星村一组已有宅基地一处（HX-001-2015），不符合一户一宅政策",
        ShenChaJieGuo2: "不通过",
      },
      descriptions4DescriptionsData: {
        ZhaiJiDiMianJi2: "120平方米",
        ShiYongZhuangTai4: "使用中",
        QuDeShiJian3: "2015-06-20",
        ZhaiJiDiBianHao1: "HX-001-2015",
        WeiZhi5: "红星村一组32号",
      },
      descriptions3DescriptionsData: {
        JiaTingChengYuan1: "张三（本人）、李四（配偶）、张小明（子女）",
        JiaTingRenKouShu2: "3人",
      },
      descriptions2DescriptionsData: {
        ShenFenZhengHao2: "420102199001011234",
        HuJiDiZhi5: "湖北省武汉市江岸区红星村一组",
        XingBie3: "男",
        XingMing1: "张三",
        ChuShengRiQi4: "1990-01-01",
      },
      dialog4Flag: false,
      dialog3Flag: false,
      table2List: [
        {
          addTime: "2020-08-15 10:30:00",
          idCard: "420102199003035567",
          handleResult: "已拆除违建，罚款5000元",
          name: "周八",
          id: "LzAsbj",
          village: "红星村二组",
          violationReason: "2020年违规占用耕地建房",
        },
        {
          addTime: "2019-11-20 14:20:00",
          idCard: "420102198512126789",
          handleResult: "限期整改，列入黑名单",
          name: "刘某某",
          id: "unJEPf",
          village: "光明村一组",
          violationReason: "2019年一户多宅，拒不整改",
        },
        {
          addTime: "2021-03-10 09:15:00",
          idCard: "420102199201019012",
          handleResult: "收回宅基地使用权",
          name: "陈某某",
          id: "iNWnou",
          village: "红星村一组",
          violationReason: "2021年非法转让宅基地",
        },
        {
          addTime: "2018-12-05 16:40:00",
          idCard: "420102198806063456",
          handleResult: "退还超占部分，罚款3000元",
          name: "杨某某",
          id: "YEfQqV",
          village: "光明村二组",
          violationReason: "2018年超标准占用宅基地",
        },
        {
          addTime: "2022-05-18 11:25:00",
          idCard: "420102199409097890",
          handleResult: "取消申请资格，列入黑名单3年",
          name: "黄某某",
          id: "YoLwKT",
          village: "红星村二组",
          violationReason: "2022年提供虚假材料申请宅基地",
        },
      ],
      table2TableRow: {},
      table2PageNumber: 1,
      table2PageSize: 10,
      table2Total: 5,
      table2Selected: [],
      table2SortField: "",
      table2SortType: "",
      dialog2Flag: false,
      dialog1Flag: false,
      descriptions1DescriptionsData: {
        PanDingYuanYin5: "该家庭在红星村一组已有宅基地一处，不符合一户一宅政策",
        ShenFenZhengHao2: "420102199001011234",
        ShenQingRenXingMing1: "张三",
        XiTongPanDingJieGuo4: "不通过",
        SuoShuCunZu3: "红星村一组",
      },
      table1List: [
        {
          idCard: "420102199001011234",
          applicantName: "张三",
          result: "不通过",
          rejectReason: "已有宅基地，不符合一户一宅",
          checkTime: "2025-01-15 14:30:25",
          reviewStatus: "已通过",
          id: "KQxNju",
          village: "红星村一组",
        },
        {
          idCard: "420102199202021456",
          applicantName: "李四",
          result: "通过",
          rejectReason: "",
          checkTime: "2025-01-15 13:20:15",
          reviewStatus: "待复核",
          id: "pyQFvS",
          village: "红星村二组",
        },
        {
          idCard: "420102198805053678",
          applicantName: "王五",
          result: "通过",
          rejectReason: "",
          checkTime: "2025-01-15 11:45:30",
          reviewStatus: "已通过",
          id: "jZEkKG",
          village: "光明村一组",
        },
        {
          idCard: "420102199512128901",
          applicantName: "赵六",
          result: "不通过",
          rejectReason: "家庭成员已有宅基地",
          checkTime: "2025-01-15 10:15:40",
          reviewStatus: "已驳回",
          id: "sdqJDw",
          village: "光明村二组",
        },
        {
          idCard: "420102199808082345",
          applicantName: "孙七",
          result: "通过",
          rejectReason: "",
          checkTime: "2025-01-15 09:30:20",
          reviewStatus: "待复核",
          id: "iKMAtZ",
          village: "红星村一组",
        },
        {
          idCard: "420102199003035567",
          applicantName: "周八",
          result: "不通过",
          rejectReason: "黑名单人员，禁止申请",
          checkTime: "2025-01-14 16:50:10",
          reviewStatus: "已通过",
          id: "QkevaL",
          village: "红星村二组",
        },
        {
          idCard: "420102199110106789",
          applicantName: "吴九",
          result: "通过",
          rejectReason: "",
          checkTime: "2025-01-14 15:20:35",
          reviewStatus: "已通过",
          id: "EYVfnT",
          village: "光明村一组",
        },
        {
          idCard: "420102198707079012",
          applicantName: "郑十",
          result: "不通过",
          rejectReason: "分户未满2年",
          checkTime: "2025-01-14 14:10:25",
          reviewStatus: "待复核",
          id: "MUJEYf",
          village: "光明村二组",
        },
        {
          idCard: "420102199406063234",
          applicantName: "钱十一",
          result: "通过",
          rejectReason: "",
          checkTime: "2025-01-14 11:30:15",
          reviewStatus: "已通过",
          id: "tKSPGW",
          village: "红星村一组",
        },
        {
          idCard: "420102199209094567",
          applicantName: "孙十二",
          result: "通过",
          rejectReason: "",
          checkTime: "2025-01-14 10:05:50",
          reviewStatus: "待复核",
          id: "iKwlsV",
          village: "红星村二组",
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
        result: {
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
              tagName: "通过",
              textColor: "",
              textFontSize: "",
              tagSize: "default",
              tagType: "success",
              text: "",
              value: "通过",
            },
            {
              insertType: "before",
              icon: "",
              tagName: "不通过",
              textColor: "",
              textFontSize: "",
              tagSize: "default",
              tagType: "danger",
              text: "",
              value: "不通过",
            },
          ],
        },
        reviewStatus: {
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
              tagName: "待复核",
              textColor: "",
              textFontSize: "",
              tagSize: "default",
              tagType: "info",
              text: "",
              value: "待复核",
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
              tagName: "已驳回",
              textColor: "",
              textFontSize: "",
              tagSize: "default",
              tagType: "warning",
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
      }
    },
    dialog2Flag(val) {
      if (!val) {
        this.$refs.form_2.resetFields();
      }
    },
    dialog4Flag(val) {
      if (!val) {
        this.$refs.form_3.resetFields();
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
  .normal_1 {
    padding: 20px;
    overflow-x: auto;
    overflow-y: auto;
    overflow: auto;
    width: 100%;
    box-sizing: border-box;
    height: 100%;
    .flex_8 {
      align-content: flex-start;
      overflow-x: auto;
      overflow-y: hidden;
      align-items: flex-start;
      flex-wrap: wrap;
      display: flex;
      width: 100%;
      box-sizing: border-box;
      justify-content: flex-start;
      .text_15 {
        margin: 0px 0px 20px 0px;
        color: #303133;
        display: flex;
        width: 100%;
        box-sizing: border-box;
        font-size: 18px;
        font-weight: bold;
      }
      .text_16 {
        margin: 0px 0px 20px 0px;
        color: #606266;
        display: flex;
        width: 100%;
        box-sizing: border-box;
        font-size: 14px;
      }
    }
    .flex_1 {
      margin: 0px 0px 20px 0px;
      flex-wrap: nowrap;
      display: flex;
      gap: 20px;
      width: 100%;
      box-sizing: border-box;
      margin-bottom: 20px;
      justify-content: flex-start;
      .flex_2 {
        padding: 20px;
        align-items: center;
        border-radius: 8px;
        flex-wrap: nowrap;
        flex: 1;
        background: linear-gradient(to bottom, #f2f9fe, #e6f4fe);
        display: flex;
        box-sizing: border-box;
        justify-content: flex-start;
        .image_1 {
          margin-right: 15px;
          width: 50px;
          margin: 0px 15px 0px 0px;
          box-sizing: border-box;
          height: 50px;
        }
        .normal_3 {
          flex: 1;
          box-sizing: border-box;
          .text_2 {
            margin: 0px 0px 8px 0px;
            color: #909399;
            display: block;
            font-size: 14px;
            box-sizing: border-box;
            margin-bottom: 8px;
          }
          .text_3 {
            font-size: 24px;
            box-sizing: border-box;
            color: #303133;
            font-weight: bold;
            display: flex;
          }
        }
      }
      .flex_3 {
        padding: 20px;
        align-items: center;
        border-radius: 8px;
        flex-wrap: nowrap;
        flex: 1;
        background: linear-gradient(to bottom, #f4fef2, #e7feee);
        display: flex;
        box-sizing: border-box;
        justify-content: flex-start;
        .image_2 {
          margin-right: 15px;
          width: 50px;
          margin: 0px 15px 0px 0px;
          box-sizing: border-box;
          height: 50px;
        }
        .normal_4 {
          flex: 1;
          box-sizing: border-box;
          .text_4 {
            margin: 0px 0px 8px 0px;
            color: #909399;
            display: block;
            font-size: 14px;
            box-sizing: border-box;
            margin-bottom: 8px;
          }
          .text_5 {
            font-size: 24px;
            box-sizing: border-box;
            color: #303133;
            font-weight: bold;
            display: flex;
          }
        }
      }
      .flex_4 {
        padding: 20px;
        align-items: center;
        border-radius: 8px;
        flex-wrap: nowrap;
        flex: 1;
        background: linear-gradient(to bottom, #f6f6ff, #ededff);
        display: flex;
        box-sizing: border-box;
        justify-content: flex-start;
        .image_3 {
          margin-right: 15px;
          width: 50px;
          margin: 0px 15px 0px 0px;
          box-sizing: border-box;
          height: 50px;
        }
        .normal_5 {
          flex: 1;
          box-sizing: border-box;
          .text_6 {
            margin: 0px 0px 8px 0px;
            color: #909399;
            display: block;
            font-size: 14px;
            box-sizing: border-box;
            margin-bottom: 8px;
          }
          .text_7 {
            font-size: 24px;
            box-sizing: border-box;
            color: #303133;
            font-weight: bold;
            display: flex;
          }
        }
      }
      .flex_5 {
        padding: 20px;
        align-items: center;
        border-radius: 8px;
        flex-wrap: nowrap;
        flex: 1;
        background: linear-gradient(to bottom, #f8fafc, #f1f5f9);
        display: flex;
        box-sizing: border-box;
        justify-content: flex-start;
        .image_4 {
          margin-right: 15px;
          width: 50px;
          margin: 0px 15px 0px 0px;
          box-sizing: border-box;
          height: 50px;
        }
        .normal_6 {
          flex: 1;
          box-sizing: border-box;
          .text_8 {
            margin: 0px 0px 8px 0px;
            color: #909399;
            display: block;
            font-size: 14px;
            box-sizing: border-box;
            margin-bottom: 8px;
          }
          .text_9 {
            font-size: 24px;
            box-sizing: border-box;
            color: #303133;
            font-weight: bold;
            display: flex;
          }
        }
      }
    }
    .card_2 {
      margin: 0px 0px 20px 0px;
      box-sizing: border-box;
      margin-bottom: 20px;
      .flex_6 {
        padding: 10px 0;
        align-items: center;
        flex-wrap: nowrap;
        display: flex;
        gap: 15px;
        box-sizing: border-box;
        justify-content: flex-start;
        .text_10 {
          font-size: 14px;
          min-width: 80px;
          box-sizing: border-box;
          color: #606266;
          display: flex;
        }
        .input_1 {
          width: 300px;
          box-sizing: border-box;
        }
        .button_1 {
          box-sizing: border-box;
          margin-left: 0px;
        }
      }
    }
    .search_1 {
      padding: 15px 15px 0px 0px;
      background-color: #fff;
      margin: 0px 0px 20px 0px;
      width: 100%;
      box-sizing: border-box;
      margin-bottom: 20px;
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
    .card_3 {
      margin: 0px 0px 2px 0px;
      box-sizing: border-box;
      .normal_7 {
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
  width: 700px;
  box-sizing: border-box;
  .normal_8 {
    padding: 20px;
    box-sizing: border-box;
    .descriptions_1 {
      padding: 0px 0px 0px 0px;
      margin: 0px 0px 20px 0px;
      box-sizing: border-box;
      margin-bottom: 20px;
    }
    .form_1 {
      box-sizing: border-box;
      .radio_1 {
        width: 100%;
        box-sizing: border-box;
      }
      .textarea_1 {
        width: 100%;
        box-sizing: border-box;
      }
      .file_upload_1 {
        width: 100%;
        box-sizing: border-box;
      }
    }
  }
}
.dialog_2 {
  width: 700px;
  box-sizing: border-box;
  .normal_9 {
    padding: 20px;
    box-sizing: border-box;
    .form_2 {
      box-sizing: border-box;
      .select_3 {
        width: 100%;
        box-sizing: border-box;
      }
      .textarea_2 {
        width: 100%;
        box-sizing: border-box;
      }
      .file_upload_2 {
        width: 100%;
        box-sizing: border-box;
      }
    }
  }
}
.dialog_3 {
  width: 900px;
  box-sizing: border-box;
  .normal_10 {
    padding: 20px;
    box-sizing: border-box;
    .flex_7 {
      margin: 0px 0px 15px 0px;
      flex-wrap: nowrap;
      display: flex;
      box-sizing: border-box;
      margin-bottom: 15px;
      justify-content: flex-end;
      .button_2 {
        box-sizing: border-box;
        margin-left: 0px;
      }
    }
    .table_2 {
      padding: 0px 0px 0px 0px;
      box-sizing: border-box;
    }
  }
}
.dialog_4 {
  width: 700px;
  box-sizing: border-box;
  .normal_11 {
    padding: 20px;
    box-sizing: border-box;
    .form_3 {
      box-sizing: border-box;
      .input_2 {
        width: 100%;
        box-sizing: border-box;
      }
      .textarea_3 {
        width: 100%;
        box-sizing: border-box;
      }
      .textarea_4 {
        width: 100%;
        box-sizing: border-box;
      }
    }
  }
}
.dialog_5 {
  width: 900px;
  box-sizing: border-box;
  .normal_12 {
    padding: 20px;
    box-sizing: border-box;
    .descriptions_2 {
      padding: 0px 0px 0px 0px;
      margin: 0px 0px 20px 0px;
      box-sizing: border-box;
      margin-bottom: 20px;
    }
    .descriptions_3 {
      padding: 0px 0px 0px 0px;
      margin: 0px 0px 20px 0px;
      box-sizing: border-box;
      margin-bottom: 20px;
    }
    .descriptions_4 {
      padding: 0px 0px 0px 0px;
      margin: 0px 0px 20px 0px;
      box-sizing: border-box;
      margin-bottom: 20px;
    }
    .descriptions_5 {
      padding: 0px 0px 0px 0px;
      margin: 0px 0px 20px 0px;
      box-sizing: border-box;
      margin-bottom: 20px;
    }
    .descriptions_6 {
      padding: 0px 0px 0px 0px;
      box-sizing: border-box;
    }
  }
}
.drawer_1 {
  box-sizing: border-box;
  .normal_13 {
    padding: 20px;
    box-sizing: border-box;
    .normal_14 {
      padding: 20px;
      margin: 0px 0px 20px 0px;
      border-radius: 8px;
      text-align: center;
      background: linear-gradient(to bottom, #f2f9fe, #e6f4fe);
      box-sizing: border-box;
      margin-bottom: 20px;
      .text_11 {
        margin: 0px 0px 10px 0px;
        color: #409eff;
        display: block;
        box-sizing: border-box;
        font-size: 18px;
        margin-bottom: 10px;
        font-weight: bold;
      }
      .text_12 {
        font-size: 14px;
        box-sizing: border-box;
        color: #909399;
        display: flex;
      }
    }
    .descriptions_7 {
      padding: 0px 0px 0px 0px;
      margin: 0px 0px 20px 0px;
      box-sizing: border-box;
      margin-bottom: 20px;
    }
    .descriptions_8 {
      padding: 0px 0px 0px 0px;
      margin: 0px 0px 20px 0px;
      box-sizing: border-box;
      margin-bottom: 20px;
    }
    .normal_15 {
      border-left: 4px solid #f56c6c;
      padding: 15px;
      box-sizing: border-box;
      background-color: #fef0f0;
      border-radius: 4px;
      .text_13 {
        margin: 0px 0px 8px 0px;
        color: #f56c6c;
        display: block;
        box-sizing: border-box;
        font-size: 14px;
        margin-bottom: 8px;
        font-weight: bold;
      }
      .text_14 {
        font-size: 14px;
        box-sizing: border-box;
        color: #606266;
        display: block;
      }
    }
  }
}
</style>
